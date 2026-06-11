package com.tickethub.backend.dto;

import com.tickethub.backend.model.SeatCategory;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.util.List;

@Data
public class BookingRequest {
    @NotBlank
    private String ticketId;

    @NotEmpty
    private List<@NotBlank String> seatNumbers;

    @Valid
    @NotEmpty
    private List<PassengerDto> passengers;

    @Size(max = 32)
    private String promoCode;

    private List<SeatCategory> seatCategories; // optional, defaults to STANDARD

    @Data
    public static class PassengerDto {
        @NotBlank
        private String name;
        @Min(0) @Max(120)
        private int age;
        @NotBlank
        @Pattern(regexp = "M|F|Other")
        private String gender;
    }
}
