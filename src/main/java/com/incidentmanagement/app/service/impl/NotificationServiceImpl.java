package com.incidentmanagement.app.service.impl;

import com.incidentmanagement.app.dto.NotificationDTO;
import com.incidentmanagement.app.exception.ResourceNotFoundException;
import com.incidentmanagement.app.model.Notification;
import com.incidentmanagement.app.repository.NotificationRepository;
import com.incidentmanagement.app.service.NotificationService;
import com.incidentmanagement.app.util.IDGenerator;
import com.incidentmanagement.app.util.TimeFormatter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class NotificationServiceImpl implements NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;
    
    @Autowired
    private IDGenerator idGenerator;
    
    @Autowired
    private TimeFormatter timeFormatter;

    @Override
    @Transactional
    public NotificationDTO createNotification(String type, String message, String details, String link, String relatedId) {
        Notification notification = new Notification();
        notification.setNotificationId(idGenerator.generateNotificationId());
        notification.setType(type);
        notification.setMessage(message);
        notification.setDetails(details);
        notification.setRead(false);
        notification.setLink(link);
        notification.setRelatedId(relatedId);
        
        Notification savedNotification = notificationRepository.save(notification);
        
        return mapToDTO(savedNotification);
    }

    @Override
    public List<NotificationDTO> getAllNotifications() {
        return notificationRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<NotificationDTO> getUnreadNotifications() {
        return notificationRepository.findByReadOrderByCreatedAtDesc(false).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<NotificationDTO> getReadNotifications() {
        return notificationRepository.findByReadOrderByCreatedAtDesc(true).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<NotificationDTO> getNotificationsByType(String type) {
        return notificationRepository.findByTypeOrderByCreatedAtDesc(type).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public NotificationDTO markAsRead(String notificationId) {
        Notification notification = notificationRepository.findById(Long.parseLong(notificationId))
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found with id: " + notificationId));
        
        notification.setRead(true);
        Notification updatedNotification = notificationRepository.save(notification);
        
        return mapToDTO(updatedNotification);
    }

    @Override
    @Transactional
    public void markAllAsRead() {
        List<Notification> unreadNotifications = notificationRepository.findByReadOrderByCreatedAtDesc(false);
        
        for (Notification notification : unreadNotifications) {
            notification.setRead(true);
            notificationRepository.save(notification);
        }
    }

    @Override
    @Transactional
    public void deleteNotification(String notificationId) {
        Notification notification = notificationRepository.findById(Long.parseLong(notificationId))
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found with id: " + notificationId));
        
        notificationRepository.delete(notification);
    }
    
    private NotificationDTO mapToDTO(Notification notification) {
        return new NotificationDTO(
            notification.getNotificationId(),
            notification.getType(),
            notification.getMessage(),
            notification.getDetails(),
            notification.isRead(),
            notification.getLink(),
            notification.getRelatedId(),
            timeFormatter.formatRelativeTime(notification.getCreatedAt()),
            notification.getCreatedAt()
        );
    }
}
