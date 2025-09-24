package com.incidentmanagement.app.controller;

import com.incidentmanagement.app.dto.NotificationDTO;
import com.incidentmanagement.app.dto.response.ApiResponse;
import com.incidentmanagement.app.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<NotificationDTO>>> getAllNotifications(
            @RequestParam(required = false) String type,
            @RequestParam(required = false) Boolean read
    ) {
        List<NotificationDTO> notifications;
        
        if (type != null) {
            notifications = notificationService.getNotificationsByType(type);
        } else if (read != null) {
            if (read) {
                notifications = notificationService.getReadNotifications();
            } else {
                notifications = notificationService.getUnreadNotifications();
            }
        } else {
            notifications = notificationService.getAllNotifications();
        }
        
        return ResponseEntity.ok(ApiResponse.success("Notifications retrieved successfully", notifications));
    }

    @GetMapping("/unread")
    public ResponseEntity<ApiResponse<List<NotificationDTO>>> getUnreadNotifications() {
        List<NotificationDTO> notifications = notificationService.getUnreadNotifications();
        return ResponseEntity.ok(ApiResponse.success("Unread notifications retrieved successfully", notifications));
    }

    @GetMapping("/read")
    public ResponseEntity<ApiResponse<List<NotificationDTO>>> getReadNotifications() {
        List<NotificationDTO> notifications = notificationService.getReadNotifications();
        return ResponseEntity.ok(ApiResponse.success("Read notifications retrieved successfully", notifications));
    }

    @PatchMapping("/{notificationId}/read")
    public ResponseEntity<ApiResponse<NotificationDTO>> markAsRead(@PathVariable String notificationId) {
        NotificationDTO notification = notificationService.markAsRead(notificationId);
        return ResponseEntity.ok(ApiResponse.success("Notification marked as read", notification));
    }

    @PatchMapping("/mark-all-read")
    public ResponseEntity<ApiResponse<Void>> markAllAsRead() {
        notificationService.markAllAsRead();
        return ResponseEntity.ok(ApiResponse.success("All notifications marked as read", null));
    }

    @DeleteMapping("/{notificationId}")
    public ResponseEntity<ApiResponse<Void>> deleteNotification(@PathVariable String notificationId) {
        notificationService.deleteNotification(notificationId);
        return ResponseEntity.ok(ApiResponse.success("Notification deleted successfully", null));
    }
}
