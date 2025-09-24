package com.incidentmanagement.app.dto.request;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;

@Data
public class IncidentRequest {
    @NotBlank(message = "Title is required")
    private String title;
    
    @NotBlank(message = "Description is required")
    private String description;
    
    @NotBlank(message = "Type is required")
    private String type;
    
    @NotBlank(message = "Priority is required")
    private String priority;
    
    private String status = "En cours"; // Default status
    
    private String assignedTo;
}
