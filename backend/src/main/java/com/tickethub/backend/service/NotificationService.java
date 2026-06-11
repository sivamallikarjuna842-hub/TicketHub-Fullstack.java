package com.tickethub.backend.service;

import com.tickethub.backend.model.Notification;
import com.tickethub.backend.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final JavaMailSender mailSender;

    public Notification sendInApp(String userId, String subject, String message, Notification.Type type) {
        return save(userId, subject, message, type, Notification.Channel.IN_APP);
    }

    public Notification sendEmail(String userId, String subject, String message, Notification.Type type) {
        Notification n = save(userId, subject, message, type, Notification.Channel.EMAIL);
        // attempt actual email - non-blocking
        try {
            SimpleMailMessage msg = new SimpleMailMessage();
            msg.setTo("user@example.com");
            msg.setSubject(subject);
            msg.setText(message);
            mailSender.send(msg);
        } catch (Exception e) {
            log.debug("Mail send skipped (no SMTP): {}", e.getMessage());
        }
        return n;
    }

    public Notification sendSms(String userId, String message, Notification.Type type) {
        // SMS stub - just records the event
        return save(userId, "SMS", message, type, Notification.Channel.SMS);
    }

    public Notification sendOtp(String userId, String otp) {
        String msg = "Your TicketHub OTP for password reset is: " + otp +
                ". This code is valid for one-time use.";
        return sendEmail(userId, "TicketHub OTP Verification", msg, Notification.Type.OTP);
    }

    public void sendBookingConfirmation(String userId, String bookingId, String ticketTitle, String seatInfo) {
        String msg = "Your booking " + bookingId + " for '" + ticketTitle + "' is confirmed. Seats: " + seatInfo;
        sendEmail(userId, "Booking Confirmed - " + ticketTitle, msg, Notification.Type.BOOKING_CONFIRMATION);
        sendSms(userId, "Booking " + bookingId + " confirmed for " + ticketTitle, Notification.Type.BOOKING_CONFIRMATION);
        sendInApp(userId, "Booking Confirmed", msg, Notification.Type.BOOKING_CONFIRMATION);
    }

    public void sendCancellation(String userId, String bookingId, String ticketTitle) {
        String msg = "Your booking " + bookingId + " for '" + ticketTitle + "' has been cancelled. Refund will be processed within 5-7 business days.";
        sendEmail(userId, "Booking Cancelled - " + ticketTitle, msg, Notification.Type.CANCELLATION);
        sendInApp(userId, "Booking Cancelled", msg, Notification.Type.CANCELLATION);
    }

    public void sendPaymentSuccess(String userId, String paymentId, double amount) {
        String msg = "Payment " + paymentId + " of ₹" + amount + " received successfully.";
        sendInApp(userId, "Payment Successful", msg, Notification.Type.PAYMENT_SUCCESS);
    }

    public void sendPaymentFailed(String userId, String paymentId, String reason) {
        String msg = "Payment " + paymentId + " failed. " + (reason != null ? reason : "Please try again or use another method.");
        sendInApp(userId, "Payment Failed", msg, Notification.Type.PAYMENT_FAILED);
    }

    private Notification save(String userId, String subject, String message, Notification.Type type, Notification.Channel channel) {
        return notificationRepository.save(Notification.builder()
                .userId(userId)
                .subject(subject)
                .message(message)
                .type(type)
                .channel(channel)
                .readFlag(false)
                .build());
    }

    public List<Notification> findForUser(String userId) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public long unreadCount(String userId) {
        return notificationRepository.countByUserIdAndReadFlagFalse(userId);
    }

    public Notification markRead(String id) {
        return notificationRepository.findById(id).map(n -> {
            n.setReadFlag(true);
            return notificationRepository.save(n);
        }).orElseThrow(() -> new IllegalArgumentException("Notification not found"));
    }
}
