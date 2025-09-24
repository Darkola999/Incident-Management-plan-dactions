package com.incidentmanagement.app.service.impl;

import com.incidentmanagement.app.dto.IncidentDTO;
import com.incidentmanagement.app.dto.request.IncidentRequest;
import com.incidentmanagement.app.exception.ResourceNotFoundException;
import com.incidentmanagement.app.model.Incident;
import com.incidentmanagement.app.repository.IncidentRepository;
import com.incidentmanagement.app.service.IncidentService;
import com.incidentmanagement.app.service.NotificationService;
import com.incidentmanagement.app.util.IDGenerator;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class IncidentServiceImpl implements IncidentService {

    @Autowired
    private IncidentRepository incidentRepository;
    
    @Autowired
    private NotificationService notificationService;
    
    @Autowired
    private IDGenerator idGenerator;

    @Override
    @Transactional
    public IncidentDTO createIncident(IncidentRequest request) {
        Incident incident = new Incident();
        incident.setIncidentId(idGenerator.generateIncidentId());
        incident.setTitle(request.getTitle());
        incident.setDescription(request.getDescription());
        incident.setType(request.getType());
        incident.setPriority(request.getPriority());
        incident.setStatus(request.getStatus());
        incident.setAssignedTo(request.getAssignedTo());
        
        Incident savedIncident = incidentRepository.save(incident);
        
        // Create notification for the new incident
        notificationService.createNotification(
            "incident_created",
            "Nouvel incident " + savedIncident.getIncidentId() + ": " + savedIncident.getTitle(),
            "Un nouvel incident de priorité " + savedIncident.getPriority() + " a été créé.",
            "/incidents/" + savedIncident.getIncidentId(),
            savedIncident.getIncidentId()
        );
        
        return mapToDTO(savedIncident);
    }

    @Override
    public IncidentDTO getIncidentById(String incidentId) {
        Incident incident = incidentRepository.findByIncidentId(incidentId)
                .orElseThrow(() -> new ResourceNotFoundException("Incident not found with id: " + incidentId));
        return mapToDTO(incident);
    }

    @Override
    public List<IncidentDTO> getAllIncidents() {
        return incidentRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<IncidentDTO> getIncidentsByStatus(String status) {
        return incidentRepository.findByStatus(status).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<IncidentDTO> getIncidentsByType(String type) {
        return incidentRepository.findByType(type).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public IncidentDTO updateIncident(String incidentId, IncidentRequest request) {
        Incident incident = incidentRepository.findByIncidentId(incidentId)
                .orElseThrow(() -> new ResourceNotFoundException("Incident not found with id: " + incidentId));
        
        String oldStatus = incident.getStatus();
        String oldAssignee = incident.getAssignedTo();
        
        incident.setTitle(request.getTitle());
        incident.setDescription(request.getDescription());
        incident.setType(request.getType());
        incident.setPriority(request.getPriority());
        incident.setStatus(request.getStatus());
        incident.setAssignedTo(request.getAssignedTo());
        
        Incident updatedIncident = incidentRepository.save(incident);
        
        // Create notification for the updated incident
        notificationService.createNotification(
            "incident_updated",
            "Mise à jour de l'incident " + updatedIncident.getIncidentId() + ": " + updatedIncident.getTitle(),
            "L'incident a été mis à jour.",
            "/incidents/" + updatedIncident.getIncidentId(),
            updatedIncident.getIncidentId()
        );
        
        // Create notification if the assignment has changed
        if (oldAssignee != null && !oldAssignee.equals(updatedIncident.getAssignedTo())) {
            notificationService.createNotification(
                "assignment_changed",
                "L'incident " + updatedIncident.getIncidentId() + " a été réassigné à " + updatedIncident.getAssignedTo(),
                "L'incident a été transféré de " + oldAssignee + " à " + updatedIncident.getAssignedTo(),
                "/incidents/" + updatedIncident.getIncidentId(),
                updatedIncident.getIncidentId()
            );
        }
        
        return mapToDTO(updatedIncident);
    }

    @Override
    @Transactional
    public IncidentDTO resolveIncident(String incidentId) {
        Incident incident = incidentRepository.findByIncidentId(incidentId)
                .orElseThrow(() -> new ResourceNotFoundException("Incident not found with id: " + incidentId));
        
        incident.setStatus("Résolu");
        incident.setResolvedAt(LocalDateTime.now());
        
        Incident resolvedIncident = incidentRepository.save(incident);
        
        // Create notification for the resolved incident
        notificationService.createNotification(
            "incident_resolved",
            "L'incident " + resolvedIncident.getIncidentId() + ": " + resolvedIncident.getTitle() + " a été résolu",
            "L'incident a été résolu par " + resolvedIncident.getAssignedTo(),
            "/incidents/" + resolvedIncident.getIncidentId(),
            resolvedIncident.getIncidentId()
        );
        
        return mapToDTO(resolvedIncident);
    }

    @Override
    @Transactional
    public void deleteIncident(String incidentId) {
        Incident incident = incidentRepository.findByIncidentId(incidentId)
                .orElseThrow(() -> new ResourceNotFoundException("Incident not found with id: " + incidentId));
        
        incidentRepository.delete(incident);
    }

    @Override
    public List<IncidentDTO> getIncidentsByPriority(String priority) {
        return incidentRepository.findByPriority(priority).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<IncidentDTO> getIncidentsByAssignee(String assignedTo) {
        return incidentRepository.findByAssignedTo(assignedTo).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    private IncidentDTO mapToDTO(Incident incident) {
        return new IncidentDTO(
            incident.getIncidentId(),
            incident.getTitle(),
            incident.getDescription(),
            incident.getType(),
            incident.getPriority(),
            incident.getStatus(),
            incident.getAssignedTo(),
            incident.getCreatedAt(),
            incident.getUpdatedAt(),
            incident.getResolvedAt()
        );
    }
}
