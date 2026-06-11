package com.tickethub.backend.repository;

import com.tickethub.backend.model.Payment;
import com.tickethub.backend.model.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, String> {
    List<Payment> findByUserIdOrderByCreatedAtDesc(String userId);
    List<Payment> findByBookingId(String bookingId);
    List<Payment> findByPaymentStatus(PaymentStatus status);
}
