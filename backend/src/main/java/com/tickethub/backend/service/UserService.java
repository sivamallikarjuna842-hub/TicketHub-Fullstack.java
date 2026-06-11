package com.tickethub.backend.service;

import com.tickethub.backend.dto.RegisterRequest;
import com.tickethub.backend.dto.UpdateProfileRequest;
import com.tickethub.backend.dto.UserResponse;
import com.tickethub.backend.model.Notification;
import com.tickethub.backend.model.Role;
import com.tickethub.backend.model.User;
import com.tickethub.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final NotificationService notificationService;

    @Transactional
    public User register(RegisterRequest req) {
        if (userRepository.existsByEmail(req.getEmail().toLowerCase())) {
            throw new IllegalArgumentException("Email already registered");
        }
        User u = User.builder()
                .name(req.getName().trim())
                .email(req.getEmail().toLowerCase().trim())
                .password(passwordEncoder.encode(req.getPassword()))
                .phone(req.getPhone())
                .role(req.getRole() != null ? req.getRole() : Role.USER)
                .build();
        u = userRepository.save(u);
        notificationService.sendInApp(u.getId(), "Welcome to TicketHub!",
                "Hi " + u.getName() + ", welcome to TicketHub. Your account has been created.",
                Notification.Type.INFO);
        return u;
    }

    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email.toLowerCase());
    }

    public Optional<User> findById(String id) {
        return userRepository.findById(id);
    }

    public List<User> findAll() {
        return userRepository.findAll();
    }

    @Transactional
    public User updateProfile(String userId, UpdateProfileRequest req) {
        User u = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        u.setName(req.getName().trim());
        if (req.getPhone() != null) u.setPhone(req.getPhone());
        if (req.getProfileImage() != null) u.setProfileImage(req.getProfileImage());
        return userRepository.save(u);
    }

    @Transactional
    public void changePassword(String userId, String currentPassword, String newPassword) {
        User u = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        if (!passwordEncoder.matches(currentPassword, u.getPassword())) {
            throw new IllegalArgumentException("Current password is incorrect");
        }
        u.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(u);
    }

    @Transactional
    public void deleteAccount(String userId) {
        userRepository.deleteById(userId);
    }

    public String generateResetOtp(String email) {
        User u = userRepository.findByEmail(email.toLowerCase())
                .orElseThrow(() -> new IllegalArgumentException("Email not registered"));
        String otp = String.format("%06d", new Random().nextInt(1_000_000));
        u.setResetOtp(otp);
        userRepository.save(u);
        notificationService.sendOtp(u.getId(), otp);
        return otp;
    }

    @Transactional
    public void resetPassword(String email, String otp, String newPassword) {
        User u = userRepository.findByEmail(email.toLowerCase())
                .orElseThrow(() -> new IllegalArgumentException("Email not registered"));
        if (u.getResetOtp() == null || !u.getResetOtp().equals(otp)) {
            throw new IllegalArgumentException("Invalid OTP");
        }
        u.setPassword(passwordEncoder.encode(newPassword));
        u.setResetOtp(null);
        userRepository.save(u);
        notificationService.sendInApp(u.getId(), "Password changed",
                "Your password has been successfully updated.",
                Notification.Type.INFO);
    }

    public boolean passwordMatches(String raw, String hash) {
        return passwordEncoder.matches(raw, hash);
    }

    public UserResponse toResponse(User u) {
        return UserResponse.builder()
                .id(u.getId())
                .name(u.getName())
                .email(u.getEmail())
                .phone(u.getPhone())
                .role(u.getRole())
                .profileImage(u.getProfileImage())
                .createdAt(u.getCreatedAt())
                .bookmarkedTicketIds(u.getBookmarkedTicketIds())
                .build();
    }
}
