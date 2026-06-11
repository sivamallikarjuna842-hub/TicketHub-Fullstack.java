package com.tickethub.backend.controller;

import com.tickethub.backend.dto.ApiResponse;
import com.tickethub.backend.dto.BookingRequest;
import com.tickethub.backend.model.Booking;
import com.tickethub.backend.model.User;
import com.tickethub.backend.security.CurrentUser;
import com.tickethub.backend.service.BookingService;
import com.tickethub.backend.service.SeatService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;
    private final SeatService seatService;

    @PostMapping
    public ResponseEntity<ApiResponse<Booking>> create(@Valid @RequestBody BookingRequest req) {
        User u = CurrentUser.require();
        Booking b = bookingService.createBooking(u.getId(), req);
        return ResponseEntity.ok(ApiResponse.ok("Booking created successfully", b));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Booking>>> myBookings() {
        User u = CurrentUser.require();
        return ResponseEntity.ok(ApiResponse.ok(bookingService.userBookings(u.getId())));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Booking>> get(@PathVariable String id) {
        User u = CurrentUser.require();
        Booking b = bookingService.findById(id);
        if (!b.getUserId().equals(u.getId()) && !u.getRole().name().equals("ADMIN")) {
            throw new SecurityException("Cannot view another user's booking");
        }
        return ResponseEntity.ok(ApiResponse.ok(b));
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse<Booking>> cancel(@PathVariable String id) {
        User u = CurrentUser.require();
        return ResponseEntity.ok(ApiResponse.ok("Booking cancelled", bookingService.cancelBooking(id, u.getId())));
    }

    @PostMapping("/hold-seats")
    public ResponseEntity<ApiResponse<Map<String, Boolean>>> holdSeats(@RequestBody Map<String, Object> body) {
        String ticketId = (String) body.get("ticketId");
        @SuppressWarnings("unchecked")
        List<String> seats = (List<String>) body.get("seats");
        String sessionId = (String) body.getOrDefault("sessionId", "default");
        boolean held = seatService.holdSeats(ticketId, seats, sessionId);
        return ResponseEntity.ok(ApiResponse.ok(Map.of("held", held)));
    }

    @PostMapping("/release-seats")
    public ResponseEntity<ApiResponse<String>> releaseSeats(@RequestBody Map<String, Object> body) {
        String ticketId = (String) body.get("ticketId");
        @SuppressWarnings("unchecked")
        List<String> seats = (List<String>) body.get("seats");
        seatService.releaseHold(ticketId, seats);
        return ResponseEntity.ok(ApiResponse.ok("Seats released", "OK"));
    }

    // ----- admin -----

    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<Booking>>> allBookings() {
        return ResponseEntity.ok(ApiResponse.ok(bookingService.all()));
    }
}