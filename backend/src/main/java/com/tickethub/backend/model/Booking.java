package com.tickethub.backend.model;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "bookings", indexes = {
        @Index(name = "idx_booking_user", columnList = "user_id"),
        @Index(name = "idx_booking_ticket", columnList = "ticket_id")
})
@EntityListeners(AuditingEntityListener.class)
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Booking {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "user_id", nullable = false, length = 64)
    private String userId;

    @Column(name = "ticket_id", nullable = false, length = 64)
    private String ticketId;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "booking_seats", joinColumns = @JoinColumn(name = "booking_id"))
    @Column(name = "seat_number")
    @Builder.Default
    private List<String> seatNumbers = new ArrayList<>();

    /** Passenger details (name, age, gender) per seat. Same order as seatNumbers. */
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "booking_passengers", joinColumns = @JoinColumn(name = "booking_id"))
    @Builder.Default
    private List<String> passengerNames = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "booking_passenger_ages", joinColumns = @JoinColumn(name = "booking_id"))
    @Builder.Default
    private List<Integer> passengerAges = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "booking_seat_categories", joinColumns = @JoinColumn(name = "booking_id"))
    @Enumerated(EnumType.STRING)
    @Builder.Default
    private List<SeatCategory> seatCategories = new ArrayList<>();

    @Column(nullable = false)
    private double baseFare;

    @Column(nullable = false)
    private double taxes;

    @Column(nullable = false)
    private double discount;

    @Column(nullable = false)
    private double totalAmount;

    @Column(length = 32)
    private String promoCode;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 32)
    private BookingStatus status;

    @Column(length = 32)
    private String paymentId;

    @CreatedDate
    @Column(name = "booking_date", updatable = false)
    private Instant bookingDate;

    @Column
    private Instant cancellationDate;

    @Column(length = 500)
    private String qrCode;

    @PrePersist
    public void prePersist() {
        if (id == null) id = "BKG-" + UUID.randomUUID().toString().substring(0, 10).toUpperCase();
        if (status == null) status = BookingStatus.PENDING;
    }
}
