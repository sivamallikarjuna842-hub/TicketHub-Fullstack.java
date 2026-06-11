package com.tickethub.backend.controller;

import com.tickethub.backend.dto.ApiResponse;
import com.tickethub.backend.dto.PaymentRequest;
import com.tickethub.backend.model.Payment;
import com.tickethub.backend.model.User;
import com.tickethub.backend.security.CurrentUser;
import com.tickethub.backend.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/process")
    public ResponseEntity<ApiResponse<Map<String, Object>>> process(@Valid @RequestBody PaymentRequest req) {
        User u = CurrentUser.require();
        Map<String, Object> result = paymentService.process(u.getId(), req);
        return ResponseEntity.ok(ApiResponse.ok("Payment processed", result));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Payment>>> myPayments() {
        User u = CurrentUser.require();
        return ResponseEntity.ok(ApiResponse.ok(paymentService.userHistory(u.getId())));
    }

    @PostMapping("/{id}/refund")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Payment>> refund(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.ok("Refund processed", paymentService.refund(id)));
    }

    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<Payment>>> allPayments() {
        return ResponseEntity.ok(ApiResponse.ok(paymentService.all()));
    }
}