package com.incidentmanagement.app.controller;

import com.incidentmanagement.app.dto.IncidentDTO;
import com.incidentmanagement.app.dto.request.IncidentRequest;
import com.incidentmanagement.app.dto.response.ApiResponse;
import com.incidentmanagement.app.service.IncidentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/incidents")
@CrossOrigin(origins = "*")
public class IncidentController {

    @Autowired
    private IncidentService incidentService;

    @PostMapping
    public ResponseEntity<ApiResponse<IncidentDTO>> createIncident(@Valid @RequestBody IncidentRequest request) {
        IncidentDTO incident = incidentService.createIncident(request);
        return new ResponseEntity<>(
                ApiResponse.success("Incident created successfully", incident),
                HttpStatus.CREATED
        );
    }

    @GetMapping("/{incidentId}")
    public ResponseEntity<ApiResponse<IncidentDTO>> getIncidentById(@PathVariable String incidentId) {
        IncidentDTO incident = incidentService.getIncidentById(incidentId);
        return ResponseEntity.ok(ApiResponse.success("Incident retrieved successfully", incident));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<IncidentDTO>>> getAllIncidents(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String priority,
            @RequestParam(required = false) String assignedTo
    ) {
        List<IncidentDTO> incidents;
        
        if (status != null) {
            incidents = incidentService.getIncidentsByStatus(status);
        } else if (type != null) {
            incidents = incidentService.getIncidentsByType(type);
        } else if (priority != null) {
            incidents = incidentService.getIncidentsByPriority(priority);
        } else if (assignedTo != null) {
            incidents = incidentService.getIncidentsByAssignee(assignedTo);
        } else {
            incidents = incidentService.getAllIncidents();
        }
        
        return ResponseEntity.ok(ApiResponse.success("Incidents retrieved successfully", incidents));
    }

    @PutMapping("/{incidentId}")
    public ResponseEntity<ApiResponse<IncidentDTO>> updateIncident(
            @PathVariable String incidentId,
            @Valid @RequestBody IncidentRequest request
    ) {
        IncidentDTO incident = incidentService.updateIncident(incidentId, request);
        return ResponseEntity.ok(ApiResponse.success("Incident updated successfully", incident));
    }

    @PutMapping("/{incidentId}/resolve")
    public ResponseEntity<ApiResponse<IncidentDTO>> resolveIncident(@PathVariable String incidentId) {
        IncidentDTO incident = incidentService.resolveIncident(incidentId);
        return ResponseEntity.ok(ApiResponse.success("Incident resolved successfully", incident));
    }

    @DeleteMapping("/{incidentId}")
    public ResponseEntity<ApiResponse<Void>> deleteIncident(@PathVariable String incidentId) {
        incidentService.deleteIncident(incidentId);
        return ResponseEntity.ok(ApiResponse.success("Incident deleted successfully", null));
    }
}
