package com.tickethub.backend.service;

import com.tickethub.backend.dto.AnalyticsResponse;
import com.tickethub.backend.model.Booking;
import com.tickethub.backend.model.BookingStatus;
import com.tickethub.backend.model.Payment;
import com.tickethub.backend.model.PaymentStatus;
import com.tickethub.backend.model.Ticket;
import com.tickethub.backend.repository.BookingRepository;
import com.tickethub.backend.repository.PaymentRepository;
import com.tickethub.backend.repository.TicketRepository;
import com.tickethub.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.*;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;
    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;

    public AnalyticsResponse dashboard() {
        List<Booking> bookings = bookingRepository.findAll();
        List<Payment> payments = paymentRepository.findAll();
        List<Ticket> tickets = ticketRepository.findAll();

        double totalRevenue = payments.stream()
                .filter(p -> p.getPaymentStatus() == PaymentStatus.SUCCESS)
                .mapToDouble(Payment::getAmount)
                .sum();

        Instant startOfToday = LocalDate.now().atStartOfDay(ZoneId.systemDefault()).toInstant();
        double dailyRevenue = payments.stream()
                .filter(p -> p.getPaymentStatus() == PaymentStatus.SUCCESS)
                .filter(p -> p.getCreatedAt() != null && !p.getCreatedAt().isBefore(startOfToday))
                .mapToDouble(Payment::getAmount)
                .sum();

        Instant startOfMonth = LocalDate.now().withDayOfMonth(1).atStartOfDay(ZoneId.systemDefault()).toInstant();
        double monthlyRevenue = payments.stream()
                .filter(p -> p.getPaymentStatus() == PaymentStatus.SUCCESS)
                .filter(p -> p.getCreatedAt() != null && !p.getCreatedAt().isBefore(startOfMonth))
                .mapToDouble(Payment::getAmount)
                .sum();

        Map<String, Long> byCategory = new HashMap<>();
        for (Booking b : bookings) {
            if (b.getStatus() != BookingStatus.CONFIRMED) continue;
            Ticket t = ticketRepository.findById(b.getTicketId()).orElse(null);
            if (t != null) byCategory.merge(t.getCategory().name(), 1L, Long::sum);
        }

        Map<String, AnalyticsResponse.RouteStat> routeMap = new LinkedHashMap<>();
        for (Booking b : bookings) {
            if (b.getStatus() != BookingStatus.CONFIRMED) continue;
            Ticket t = ticketRepository.findById(b.getTicketId()).orElse(null);
            if (t == null) continue;
            String src = t.getSource() == null ? "?" : t.getSource();
            String dst = t.getDestination() == null ? "?" : t.getDestination();
            String key = src + " → " + dst;
            routeMap.computeIfAbsent(key, k -> AnalyticsResponse.RouteStat.builder()
                    .label(k).source(src).destination(dst)
                    .bookingCount(0).revenue(0).build());
            AnalyticsResponse.RouteStat s = routeMap.get(key);
            s.setBookingCount(s.getBookingCount() + 1);
            s.setRevenue(s.getRevenue() + b.getTotalAmount());
        }
        List<AnalyticsResponse.RouteStat> popularRoutes = routeMap.values().stream()
                .sorted(Comparator.comparingLong(AnalyticsResponse.RouteStat::getBookingCount).reversed())
                .limit(10)
                .collect(Collectors.toList());

        List<AnalyticsResponse.MonthlyRevenue> monthly = new ArrayList<>();
        YearMonth current = YearMonth.now();
        for (int i = 5; i >= 0; i--) {
            YearMonth ym = current.minusMonths(i);
            Instant from = ym.atDay(1).atStartOfDay(ZoneId.systemDefault()).toInstant();
            Instant to = ym.plusMonths(1).atDay(1).atStartOfDay(ZoneId.systemDefault()).toInstant();
            double rev = payments.stream()
                    .filter(p -> p.getPaymentStatus() == PaymentStatus.SUCCESS)
                    .filter(p -> p.getCreatedAt() != null && !p.getCreatedAt().isBefore(from) && p.getCreatedAt().isBefore(to))
                    .mapToDouble(Payment::getAmount).sum();
            long count = bookings.stream()
                    .filter(b -> b.getStatus() == BookingStatus.CONFIRMED)
                    .filter(b -> b.getBookingDate() != null && !b.getBookingDate().isBefore(from) && b.getBookingDate().isBefore(to))
                    .count();
            monthly.add(AnalyticsResponse.MonthlyRevenue.builder()
                    .month(ym.getMonth().getDisplayName(java.time.format.TextStyle.SHORT, Locale.ENGLISH))
                    .revenue(round(rev))
                    .bookings(count)
                    .build());
        }

        return AnalyticsResponse.builder()
                .totalRevenue(round(totalRevenue))
                .dailyRevenue(round(dailyRevenue))
                .monthlyRevenue(round(monthlyRevenue))
                .totalBookings(bookings.stream().filter(b -> b.getStatus() == BookingStatus.CONFIRMED).count())
                .totalUsers(userRepository.count())
                .totalTickets(tickets.size())
                .bookingsByCategory(byCategory)
                .popularRoutes(popularRoutes)
                .monthlyTrend(monthly)
                .build();
    }

    private static double round(double v) {
        return Math.round(v * 100.0) / 100.0;
    }
}
