package com.incidentmanagement.app.service;

import com.incidentmanagement.app.dto.IncidentDTO;
import com.incidentmanagement.app.dto.request.IncidentRequest;
import java.util.List;

public interface IncidentService {
    IncidentDTO createIncident(IncidentRequest request);
    
    IncidentDTO getIncidentById(String incidentId);
    
    List<IncidentDTO> getAllIncidents();
    
    List<IncidentDTO> getIncidentsByStatus(String status);
    
    List<IncidentDTO> getIncidentsByType(String type);
    
    IncidentDTO updateIncident(String incidentId, IncidentRequest request);
    
    IncidentDTO resolveIncident(String incidentId);
    
    void deleteIncident(String incidentId);
    
    List<IncidentDTO> getIncidentsByPriority(String priority);
    
    List<IncidentDTO> getIncidentsByAssignee(String assignedTo);
}
