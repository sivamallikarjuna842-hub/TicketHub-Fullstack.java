package com.tickethub.backend.service;

import com.tickethub.backend.dto.PaymentRequest;
import com.tickethub.backend.model.*;
import com.tickethub.backend.repository.BookingRepository;
import com.tickethub.backend.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final BookingService bookingService;
    private final NotificationService notificationService;

    /**
     * Simulates a payment gateway. In production, integrate Razorpay / Stripe.
     * <p>Cards ending in "0000" fail; everything else succeeds. UPI simulating @fail fails.</p>
     */
    @Transactional
    public Map<String, Object> process(String userId, PaymentRequest req) {
        Booking b = bookingRepository.findById(req.getBookingId())
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));
        if (!b.getUserId().equals(userId)) {
            throw new SecurityException("Cannot pay for another user's booking");
        }
        if (b.getStatus() == BookingStatus.CONFIRMED) {
            throw new IllegalArgumentException("Booking already paid");
        }
        if (b.getStatus() == BookingStatus.CANCELLED) {
            throw new IllegalArgumentException("Booking is cancelled");
        }

        // Simulated validation
        boolean success = simulateSuccess(req);
        Payment payment = Payment.builder()
                .bookingId(b.getId())
                .userId(userId)
                .amount(req.getAmount())
                .paymentMethod(req.getMethod())
                .paymentStatus(success ? PaymentStatus.SUCCESS : PaymentStatus.FAILED)
                .notes(success ? "Payment processed successfully" : "Simulated failure (use valid details)")
                .build();
        payment = paymentRepository.save(payment);

        if (success) {
            bookingService.confirmBooking(b.getId(), payment.getId());
            notificationService.sendPaymentSuccess(userId, payment.getId(), payment.getAmount());
            return Map.of(
                    "success", true,
                    "payment", payment,
                    "booking", bookingService.findById(b.getId())
            );
        } else {
            notificationService.sendPaymentFailed(userId, payment.getId(), "Payment was declined");
            return Map.of(
                    "success", false,
                    "payment", payment,
                    "message", "Payment was declined. Please use valid card/UPI details."
            );
        }
    }

    @Transactional
    public Payment refund(String paymentId) {
        Payment p = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new IllegalArgumentException("Payment not found"));
        p.setPaymentStatus(PaymentStatus.REFUNDED);
        p.setNotes("Refund processed");
        p = paymentRepository.save(p);
        Booking b = bookingRepository.findById(p.getBookingId()).orElse(null);
        if (b != null) {
            b.setStatus(BookingStatus.REFUNDED);
            bookingRepository.save(b);
            notificationService.sendInApp(p.getUserId(), "Refund processed",
                    "Refund of ₹" + p.getAmount() + " for booking " + b.getId() + " has been processed.",
                    Notification.Type.PAYMENT_SUCCESS);
        }
        return p;
    }

    public List<Payment> userHistory(String userId) {
        return paymentRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public List<Payment> all() {
        return paymentRepository.findAll();
    }

    private boolean simulateSuccess(PaymentRequest req) {
        if (req.getDetails() != null) {
            // Cards ending in 0000 fail
            if (req.getMethod() == PaymentMethod.CREDIT_CARD || req.getMethod() == PaymentMethod.DEBIT_CARD) {
                String num = req.getDetails().getOrDefault("cardNumber", "");
                if (num.endsWith("0000")) return false;
            }
            // UPI with @fail fails
            if (req.getMethod() == PaymentMethod.UPI) {
                String upi = req.getDetails().getOrDefault("upiId", "");
                if (upi.contains("@fail")) return false;
            }
        }
        return true;
    }
}
