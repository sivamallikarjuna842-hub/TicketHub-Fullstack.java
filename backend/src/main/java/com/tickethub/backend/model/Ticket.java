package com.tickethub.backend.model;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;

@Entity
@Table(name = "tickets")
@EntityListeners(AuditingEntityListener.class)
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Ticket {

    @Id
    @Column(length = 64)
    private String id;

    @Column(nullable = false, length = 200)
    private String title;

    /** Operator/provider name (e.g. "RedBus", "IndiGo", "PVR"). */
    @Column(length = 120)
    private String provider;

    @Column(length = 120)
    private String source;

    @Column(length = 120)
    private String destination;

    @Column
    private LocalDate travelDate;

    @Column
    private LocalTime departureTime;

    @Column
    private LocalTime arrivalTime;

    @Column(nullable = false)
    private double price;

    @Column(nullable = false)
    private double vipPrice;

    @Column(nullable = false)
    private double premiumPrice;

    @Column(nullable = false)
    private int totalSeats;

    @Column(nullable = false)
    private int availableSeats;

    @Column
    private double rating;

    @Column(length = 1000)
    private String description;

    @Column(length = 500)
    private String imageUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 32)
    private TicketCategory category;

    @Column(nullable = false)
    private boolean active;

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    @PrePersist
    public void prePersist() {
        if (id == null) id = "TKT-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        if (vipPrice <= 0) vipPrice = price * 1.5;
        if (premiumPrice <= 0) premiumPrice = price * 1.2;
        active = true;
    }
}
