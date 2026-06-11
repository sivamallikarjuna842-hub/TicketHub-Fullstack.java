package com.tickethub.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UpdateProfileRequest {
    @NotBlank
    @Size(min = 2, max = 120)
    private String name;
    private String phone;
    /** Optional. Data URL. */
    private String profileImage;
}
