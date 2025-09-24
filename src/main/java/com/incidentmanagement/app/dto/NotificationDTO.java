package com.incidentmanagement.app.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NotificationDTO {
    private String notificationId;
    private String type;
    private String message;
    private String details;
    private boolean read;
    private String link;
    private String relatedId;
    private String time; // Relative time (e.g., "2 hours ago")
    private LocalDateTime createdAt;
}
