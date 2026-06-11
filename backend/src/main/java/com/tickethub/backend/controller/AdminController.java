package com.tickethub.backend.controller;

import com.tickethub.backend.dto.AnalyticsResponse;
import com.tickethub.backend.dto.ApiResponse;
import com.tickethub.backend.model.BookingStatus;
import com.tickethub.backend.model.TicketCategory;
import com.tickethub.backend.service.AnalyticsService;
import com.tickethub.backend.service.BookingService;
import com.tickethub.backend.service.TicketService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final AnalyticsService analyticsService;
    private final BookingService bookingService;
    private final TicketService ticketService;

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<AnalyticsResponse>> dashboard() {
        return ResponseEntity.ok(ApiResponse.ok(analyticsService.dashboard()));
    }

    @GetMapping("/stats/bookings")
    public ResponseEntity<ApiResponse<Map<String, Long>>> bookingStats() {
        Map<String, Long> stats = Map.of(
                "total", (long) bookingService.all().size(),
                "confirmed", bookingService.countByStatus(BookingStatus.CONFIRMED),
                "pending", bookingService.countByStatus(BookingStatus.PENDING),
                "cancelled", bookingService.countByStatus(BookingStatus.CANCELLED),
                "refunded", bookingService.countByStatus(BookingStatus.REFUNDED)
        );
        return ResponseEntity.ok(ApiResponse.ok(stats));
    }

    @GetMapping("/stats/tickets-by-category")
    public ResponseEntity<ApiResponse<Map<TicketCategory, Long>>> ticketsByCategory() {
        return ResponseEntity.ok(ApiResponse.ok(ticketService.countByCategory()));
    }

    @GetMapping("/stats/revenue")
    public ResponseEntity<ApiResponse<AnalyticsResponse>> revenueStats() {
        return ResponseEntity.ok(ApiResponse.ok(analyticsService.dashboard()));
    }
}