package com.tickethub.backend.controller;

import com.tickethub.backend.dto.*;
import com.tickethub.backend.model.Ticket;
import com.tickethub.backend.model.TicketCategory;
import com.tickethub.backend.service.TicketService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {

    private final TicketService ticketService;

    // ----- public listing / search -----

    @GetMapping
    public ResponseEntity<ApiResponse<List<Ticket>>> list() {
        return ResponseEntity.ok(ApiResponse.ok(ticketService.findActive()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Ticket>> get(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.ok(ticketService.findById(id)));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<Ticket>>> search(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String source,
            @RequestParam(required = false) String destination,
            @RequestParam(required = false) TicketCategory category,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) Double minRating,
            @RequestParam(required = false, defaultValue = "rating") String sort) {
        return ResponseEntity.ok(ApiResponse.ok(
                ticketService.search(q, source, destination, category, date, minPrice, maxPrice, minRating, sort)));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<ApiResponse<List<Ticket>>> byCategory(@PathVariable TicketCategory category) {
        return ResponseEntity.ok(ApiResponse.ok(ticketService.findByCategory(category)));
    }

    @GetMapping("/{id}/seats/layout")
    public ResponseEntity<ApiResponse<SeatLayoutResponse>> seatLayout(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.ok(ticketService.seatLayout(id)));
    }

    // ----- admin / agent -----

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'AGENT')")
    public ResponseEntity<ApiResponse<Ticket>> create(@Valid @RequestBody TicketRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Ticket created", ticketService.create(req)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'AGENT')")
    public ResponseEntity<ApiResponse<Ticket>> update(@PathVariable String id, @Valid @RequestBody TicketRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Ticket updated", ticketService.update(id, req)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable String id) {
        ticketService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok("Ticket deleted", "OK"));
    }
}
