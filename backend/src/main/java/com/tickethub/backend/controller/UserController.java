package com.tickethub.backend.controller;

import com.tickethub.backend.dto.*;
import com.tickethub.backend.model.User;
import com.tickethub.backend.security.CurrentUser;
import com.tickethub.backend.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<UserResponse>> me() {
        User u = CurrentUser.require();
        return ResponseEntity.ok(ApiResponse.ok(userService.toResponse(u)));
    }

    @PutMapping("/me")
    public ResponseEntity<ApiResponse<UserResponse>> updateMe(@Valid @RequestBody UpdateProfileRequest req) {
        User u = CurrentUser.require();
        return ResponseEntity.ok(ApiResponse.ok(userService.toResponse(userService.updateProfile(u.getId(), req))));
    }

    @PostMapping("/me/change-password")
    public ResponseEntity<ApiResponse<String>> changePassword(@Valid @RequestBody ChangePasswordRequest req) {
        User u = CurrentUser.require();
        userService.changePassword(u.getId(), req.getCurrentPassword(), req.getNewPassword());
        return ResponseEntity.ok(ApiResponse.ok("Password changed", "OK"));
    }

    @DeleteMapping("/me")
    public ResponseEntity<ApiResponse<String>> deleteMe() {
        User u = CurrentUser.require();
        userService.deleteAccount(u.getId());
        return ResponseEntity.ok(ApiResponse.ok("Account deleted", "OK"));
    }

    // ---- admin ----

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<UserResponse>>> list() {
        List<UserResponse> list = userService.findAll().stream().map(userService::toResponse).toList();
        return ResponseEntity.ok(ApiResponse.ok(list));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<UserResponse>> get(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.ok(userService.toResponse(
                userService.findById(id).orElseThrow(() -> new IllegalArgumentException("User not found")))));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<UserResponse>> update(@PathVariable String id, @Valid @RequestBody UpdateProfileRequest req) {
        return ResponseEntity.ok(ApiResponse.ok(userService.toResponse(userService.updateProfile(id, req))));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> delete(@PathVariable String id) {
        userService.deleteAccount(id);
        return ResponseEntity.ok(ApiResponse.ok("User deleted", "OK"));
    }
}
