package com.incidentmanagement.app.dto.request;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Data
public class ActionPlanRequest {
    @NotBlank(message = "Title is required")
    private String title;
    
    @NotBlank(message = "Description is required")
    private String description;
    
    @NotBlank(message = "Type is required")
    private String type;
    
    @NotBlank(message = "Related incident ID is required")
    private String relatedIncidentId;
    
    private String status = "Planifié"; // Default status
    
    private int progress = 0; // Default progress
    
    private String assignedTo;
    
    @NotNull(message = "Due date is required")
    private LocalDateTime dueDate;
}
