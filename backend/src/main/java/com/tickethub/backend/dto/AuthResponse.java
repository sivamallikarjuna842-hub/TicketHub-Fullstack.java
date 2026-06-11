package com.tickethub.backend.dto;

import com.tickethub.backend.model.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String refreshToken;
    private long expiresAt;
    private UserResponse user;
}
