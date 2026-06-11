package com.tickethub.backend.service;

import com.tickethub.backend.dto.BookingRequest;
import com.tickethub.backend.dto.SeatLayoutResponse;
import com.tickethub.backend.model.*;
import com.tickethub.backend.repository.BookingRepository;
import com.tickethub.backend.repository.TicketRepository;
import com.tickethub.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.*;

@Service
@RequiredArgsConstructor
public class BookingService {

    public static final double GST_RATE = 0.05; // 5% GST for transport / 18% for entertainment
    public static final double GST_RATE_ENTERTAINMENT = 0.18;

    private final BookingRepository bookingRepository;
    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;
    private final SeatService seatService;
    private final NotificationService notificationService;

    /** Available promo codes: 10% off. */
    public static final Map<String, Double> PROMO_CODES = Map.of(
            "TICKETHUB10", 0.10,
            "WELCOME20", 0.20,
            "FESTIVE15", 0.15
    );

    @Transactional
    public Booking createBooking(String userId, BookingRequest req) {
        if (userId == null) throw new SecurityException("Authentication required");
        Ticket ticket = ticketRepository.findById(req.getTicketId())
                .orElseThrow(() -> new IllegalArgumentException("Ticket not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        // Validate seat availability
        SeatLayoutResponse layout = seatService.getLayout(req.getTicketId());
        Set<String> occupied = new HashSet<>(layout.getOccupiedSeats());
        for (String seat : req.getSeatNumbers()) {
            if (occupied.contains(seat)) {
                throw new IllegalArgumentException("Seat " + seat + " is no longer available");
            }
        }
        if (req.getSeatNumbers().size() > ticket.getAvailableSeats()) {
            throw new IllegalArgumentException("Not enough seats available");
        }
        if (req.getPassengers().size() != req.getSeatNumbers().size()) {
            throw new IllegalArgumentException("Passenger count must match seat count");
        }

        // Build per-seat categories
        List<SeatCategory> cats = new ArrayList<>();
        if (req.getSeatCategories() != null && req.getSeatCategories().size() == req.getSeatNumbers().size()) {
            cats.addAll(req.getSeatCategories());
        } else {
            // derive from layout
            Map<String, SeatLayoutResponse.Seat> seatByLabel = new HashMap<>();
            for (SeatLayoutResponse.Seat s : layout.getSeats()) seatByLabel.put(s.getLabel(), s);
            for (String label : req.getSeatNumbers()) {
                SeatLayoutResponse.Seat s = seatByLabel.get(label);
                cats.add(s != null ? s.getCategory() : SeatCategory.STANDARD);
            }
        }

        // Compute fare
        double baseFare = 0;
        Map<String, SeatLayoutResponse.Seat> seatByLabel = new HashMap<>();
        for (SeatLayoutResponse.Seat s : layout.getSeats()) seatByLabel.put(s.getLabel(), s);
        for (int i = 0; i < req.getSeatNumbers().size(); i++) {
            String label = req.getSeatNumbers().get(i);
            SeatLayoutResponse.Seat s = seatByLabel.get(label);
            baseFare += s != null ? s.getPrice() : ticket.getPrice();
        }
        double gstRate = isEntertainment(ticket.getCategory()) ? GST_RATE_ENTERTAINMENT : GST_RATE;
        double taxes = round(baseFare * gstRate);
        double discount = 0;
        if (req.getPromoCode() != null && !req.getPromoCode().isBlank()) {
            String code = req.getPromoCode().trim().toUpperCase();
            Double pct = PROMO_CODES.get(code);
            if (pct != null) discount = round(baseFare * pct);
            else throw new IllegalArgumentException("Invalid promo code: " + code);
        }
        double total = round(baseFare + taxes - discount);

        List<String> passengerNames = new ArrayList<>();
        List<Integer> passengerAges = new ArrayList<>();
        for (var p : req.getPassengers()) {
            passengerNames.add(p.getName());
            passengerAges.add(p.getAge());
        }

        String qr = "QR-" + UUID.randomUUID().toString().replace("-", "").substring(0, 16).toUpperCase();

        Booking b = Booking.builder()
                .userId(userId)
                .ticketId(req.getTicketId())
                .seatNumbers(new ArrayList<>(req.getSeatNumbers()))
                .passengerNames(passengerNames)
                .passengerAges(passengerAges)
                .seatCategories(cats)
                .baseFare(round(baseFare))
                .taxes(taxes)
                .discount(discount)
                .totalAmount(total)
                .promoCode(req.getPromoCode())
                .status(BookingStatus.PENDING)
                .qrCode(qr)
                .build();
        b = bookingRepository.save(b);

        // Update ticket availability
        ticket.setAvailableSeats(ticket.getAvailableSeats() - req.getSeatNumbers().size());
        ticketRepository.save(ticket);

        return b;
    }

    @Transactional
    public Booking confirmBooking(String bookingId, String paymentId) {
        Booking found = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));
        found.setStatus(BookingStatus.CONFIRMED);
        found.setPaymentId(paymentId);
        Booking saved = bookingRepository.save(found);

        Ticket t = ticketRepository.findById(saved.getTicketId()).orElse(null);
        if (t != null) {
            notificationService.sendBookingConfirmation(saved.getUserId(), saved.getId(), t.getTitle(),
                    String.join(", ", saved.getSeatNumbers()));
        }
        return saved;
    }

    @Transactional
    public Booking cancelBooking(String bookingId, String userId) {
        Booking b = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));
        if (!b.getUserId().equals(userId)) {
            throw new SecurityException("Cannot cancel another user's booking");
        }
        if (b.getStatus() == BookingStatus.CANCELLED) {
            throw new IllegalArgumentException("Booking already cancelled");
        }
        b.setStatus(BookingStatus.CANCELLED);
        b.setCancellationDate(Instant.now());
        b = bookingRepository.save(b);

        // restore available seats
        final Booking finalB = b;
        ticketRepository.findById(b.getTicketId()).ifPresent(t -> {
            t.setAvailableSeats(t.getAvailableSeats() + finalB.getSeatNumbers().size());
            ticketRepository.save(t);
        });

        Ticket t = ticketRepository.findById(b.getTicketId()).orElse(null);
        if (t != null) notificationService.sendCancellation(b.getUserId(), b.getId(), t.getTitle());
        return b;
    }

    public List<Booking> userBookings(String userId) {
        return bookingRepository.findByUserIdOrderByBookingDateDesc(userId);
    }

    public Booking findById(String id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));
    }

    public List<Booking> all() {
        return bookingRepository.findAll();
    }

    public long countByStatus(BookingStatus s) {
        return bookingRepository.countByStatus(s);
    }

    private static boolean isEntertainment(TicketCategory c) {
        return c == TicketCategory.MOVIE || c == TicketCategory.CONCERT
                || c == TicketCategory.SPORTS || c == TicketCategory.THEATER
                || c == TicketCategory.EVENT;
    }

    private static double round(double v) {
        return Math.round(v * 100.0) / 100.0;
    }
}
