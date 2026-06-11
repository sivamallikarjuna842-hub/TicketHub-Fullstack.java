package com.tickethub.backend.dto;

import com.tickethub.backend.model.TicketCategory;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class TicketRequest {
    @NotBlank @Size(max = 200)
    private String title;
    private String provider;
    private String source;
    private String destination;
    private LocalDate travelDate;
    private LocalTime departureTime;
    private LocalTime arrivalTime;
    @Positive
    private double price;
    private Double vipPrice;
    private Double premiumPrice;
    @Positive
    private int totalSeats;
    private Double rating;
    @Size(max = 1000)
    private String description;
    @Size(max = 500)
    private String imageUrl;
    @NotNull
    private TicketCategory category;
    private Boolean active;
}
