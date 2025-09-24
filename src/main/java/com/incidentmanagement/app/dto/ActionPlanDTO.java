package com.incidentmanagement.app.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ActionPlanDTO {
    private String actionPlanId;
    private String title;
    private String description;
    private String type;
    private String status;
    private int progress;
    private String relatedIncidentId;
    private String assignedTo;
    private LocalDateTime dueDate;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
