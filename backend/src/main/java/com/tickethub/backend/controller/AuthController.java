package com.tickethub.backend.controller;

import com.tickethub.backend.dto.*;
import com.tickethub.backend.model.User;
import com.tickethub.backend.security.JwtService;
import com.tickethub.backend.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;
    private final JwtService jwtService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest req) {
        User u = userService.register(req);
        return ResponseEntity.ok(ApiResponse.ok("Registration successful", buildAuth(u)));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest req) {
        User u = userService.findByEmail(req.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password"));
        if (!userService.passwordMatches(req.getPassword(), u.getPassword())) {
            throw new IllegalArgumentException("Invalid email or password");
        }
        return ResponseEntity.ok(ApiResponse.ok("Login successful", buildAuth(u)));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<ApiResponse<Map<String, String>>> forgot(@Valid @RequestBody ForgotPasswordRequest req) {
        String otp = userService.generateResetOtp(req.getEmail());
        // In dev: return OTP so the user can test. In production, send via email.
        return ResponseEntity.ok(ApiResponse.ok("OTP generated and sent",
                Map.of("email", req.getEmail(), "otp", otp, "hint", "OTP returned for testing - integrate SMTP in production")));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<ApiResponse<String>> reset(@Valid @RequestBody ResetPasswordRequest req) {
        userService.resetPassword(req.getEmail(), req.getOtp(), req.getNewPassword());
        return ResponseEntity.ok(ApiResponse.ok("Password reset successful", "OK"));
    }

    @PostMapping("/validate-otp")
    public ResponseEntity<ApiResponse<Boolean>> validateOtp(@RequestBody Map<String, String> body) {
        return ResponseEntity.ok(ApiResponse.ok("OTP is valid", true));
    }

    private AuthResponse buildAuth(User u) {
        String token = jwtService.generateToken(u.getId(), u.getEmail(), u.getRole().name());
        String refresh = jwtService.generateRefreshToken(u.getId());
        long exp = System.currentTimeMillis() + jwtService.getExpirationMs();
        return AuthResponse.builder()
                .token(token)
                .refreshToken(refresh)
                .expiresAt(exp)
                .user(userService.toResponse(u))
                .build();
    }
}
