package com.tickethub.backend.dto;

import com.tickethub.backend.model.PaymentMethod;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.util.Map;

@Data
public class PaymentRequest {
    @NotNull
    private String bookingId;

    @NotNull
    @Positive
    private Double amount;

    @NotNull
    private PaymentMethod method;

    /** UPI id, last-4 card digits, bank code, etc. */
    private Map<String, String> details;
}
