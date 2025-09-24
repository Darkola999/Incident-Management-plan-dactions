package com.incidentmanagement.app.service;

import com.incidentmanagement.app.dto.NotificationDTO;
import java.util.List;

public interface NotificationService {
    NotificationDTO createNotification(String type, String message, String details, String link, String relatedId);
    
    List<NotificationDTO> getAllNotifications();
    
    List<NotificationDTO> getUnreadNotifications();
    
    List<NotificationDTO> getReadNotifications();
    
    List<NotificationDTO> getNotificationsByType(String type);
    
    NotificationDTO markAsRead(String notificationId);
    
    void markAllAsRead();
    
    void deleteNotification(String notificationId);
}
