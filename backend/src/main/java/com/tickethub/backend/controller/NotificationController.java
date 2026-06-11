package com.tickethub.backend.controller;

import com.tickethub.backend.dto.ApiResponse;
import com.tickethub.backend.model.Notification;
import com.tickethub.backend.model.User;
import com.tickethub.backend.security.CurrentUser;
import com.tickethub.backend.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Notification>>> myNotifications() {
        User u = CurrentUser.require();
        return ResponseEntity.ok(ApiResponse.ok(notificationService.findForUser(u.getId())));
    }

    @GetMapping("/unread-count")
    public ResponseEntity<ApiResponse<Map<String, Long>>> unreadCount() {
        User u = CurrentUser.require();
        return ResponseEntity.ok(ApiResponse.ok(Map.of("count", notificationService.unreadCount(u.getId()))));
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<ApiResponse<Notification>> markRead(@PathVariable String id) {
        return ResponseEntity.ok(ApiResponse.ok("Notification marked as read", notificationService.markRead(id)));
    }

    @PutMapping("/mark-all-read")
    public ResponseEntity<ApiResponse<String>> markAllRead() {
        User u = CurrentUser.require();
        List<Notification> notifications = notificationService.findForUser(u.getId());
        for (Notification n : notifications) {
            if (!n.isReadFlag()) {
                notificationService.markRead(n.getId());
            }
        }
        return ResponseEntity.ok(ApiResponse.ok("All notifications marked as read", "OK"));
    }
}