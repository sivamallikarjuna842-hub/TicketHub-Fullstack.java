package com.tickethub.backend.security;

import com.tickethub.backend.model.User;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.Optional;

public final class CurrentUser {
    private CurrentUser() {}

    public static Optional<User> get() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null) return Optional.empty();
        Object principal = auth.getPrincipal();
        return principal instanceof User u ? Optional.of(u) : Optional.empty();
    }

    public static User require() {
        return get().orElseThrow(() -> new SecurityException("Authentication required"));
    }
}
