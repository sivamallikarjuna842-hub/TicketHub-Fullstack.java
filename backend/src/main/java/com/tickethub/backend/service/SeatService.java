package com.tickethub.backend.service;

import com.tickethub.backend.dto.SeatLayoutResponse;
import com.tickethub.backend.model.SeatCategory;
import com.tickethub.backend.model.Ticket;
import com.tickethub.backend.repository.BookingRepository;
import com.tickethub.backend.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

/**
 * Generates a virtual seat layout for any ticket (Movie/Concert/Sports/Theater/Bus/Train/Flight).
 * Bus/Train/Flight use a single-row numeric layout; others use row+col (A1, A2…).
 *
 * Occupied seats are derived from CONFIRMED bookings for that ticket.
 */
@Service
@RequiredArgsConstructor
public class SeatService {

    private final TicketRepository ticketRepository;
    private final BookingRepository bookingRepository;

    // Reserved seats (in-flight selections) per ticket
    private final Map<String, Set<String>> reservedSeats = new ConcurrentHashMap<>();

    public static final int DEFAULT_COLS = 10;

    public SeatLayoutResponse getLayout(String ticketId) {
        Ticket t = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new IllegalArgumentException("Ticket not found"));

        Set<String> occupied = new HashSet<>();
        bookingRepository.findByTicketId(ticketId).stream()
                .filter(b -> b.getStatus() == com.tickethub.backend.model.BookingStatus.CONFIRMED)
                .forEach(b -> occupied.addAll(b.getSeatNumbers()));

        int total = t.getTotalSeats();
        int rows;
        int cols;
        if (t.getCategory() == com.tickethub.backend.model.TicketCategory.BUS
                || t.getCategory() == com.tickethub.backend.model.TicketCategory.TRAIN) {
            cols = 4; // 2-2
            rows = (int) Math.ceil(total / (double) cols);
        } else if (t.getCategory() == com.tickethub.backend.model.TicketCategory.FLIGHT) {
            cols = 6; // 3-3
            rows = (int) Math.ceil(total / (double) cols);
        } else {
            cols = DEFAULT_COLS;
            rows = (int) Math.ceil(total / (double) cols);
        }

        List<SeatLayoutResponse.Seat> seats = new ArrayList<>();
        for (int i = 1; i <= total; i++) {
            int rowIdx = (i - 1) / cols;
            int colIdx = (i - 1) % cols;
            String label = rowLetter(rowIdx) + (colIdx + 1);
            SeatCategory cat = seatCategory(rowIdx, rows);
            double price = priceForCategory(t, cat);
            boolean available = !occupied.contains(label);
            seats.add(SeatLayoutResponse.Seat.builder()
                    .seatId(i)
                    .row(rowIdx)
                    .col(colIdx)
                    .label(label)
                    .available(available)
                    .category(cat)
                    .price(price)
                    .build());
        }
        return SeatLayoutResponse.builder()
                .totalSeats(total)
                .rows(rows)
                .cols(cols)
                .seats(seats)
                .occupiedSeats(occupied.stream().sorted().collect(Collectors.toList()))
                .build();
    }

    /** First row = VIP, next 2 = Premium, rest = Standard. */
    public SeatCategory seatCategory(int rowIdx, int totalRows) {
        if (rowIdx == 0) return SeatCategory.VIP;
        if (rowIdx <= 1) return SeatCategory.PREMIUM;
        return SeatCategory.STANDARD;
    }

    public double priceForCategory(Ticket t, SeatCategory cat) {
        return switch (cat) {
            case VIP -> t.getVipPrice() > 0 ? t.getVipPrice() : t.getPrice() * 1.5;
            case PREMIUM -> t.getPremiumPrice() > 0 ? t.getPremiumPrice() : t.getPrice() * 1.2;
            case STANDARD -> t.getPrice();
        };
    }

    public static String rowLetter(int rowIdx) {
        return String.valueOf((char) ('A' + rowIdx));
    }

    /** Hold a seat for the duration of checkout. Returns true if held successfully. */
    public boolean holdSeats(String ticketId, List<String> seats, String sessionId) {
        Set<String> held = reservedSeats.computeIfAbsent(ticketId, k -> ConcurrentHashMap.newKeySet());
        synchronized (held) {
            for (String s : seats) {
                if (held.contains(s)) return false;
            }
            held.addAll(seats);
        }
        return true;
    }

    public void releaseHold(String ticketId, List<String> seats) {
        Set<String> held = reservedSeats.get(ticketId);
        if (held != null) held.removeAll(seats);
    }
}
