package com.incidentmanagement.app.service.impl;

import com.incidentmanagement.app.dto.ActionPlanDTO;
import com.incidentmanagement.app.dto.request.ActionPlanRequest;
import com.incidentmanagement.app.exception.ResourceNotFoundException;
import com.incidentmanagement.app.model.ActionPlan;
import com.incidentmanagement.app.repository.ActionPlanRepository;
import com.incidentmanagement.app.repository.IncidentRepository;
import com.incidentmanagement.app.service.ActionPlanService;
import com.incidentmanagement.app.service.NotificationService;
import com.incidentmanagement.app.util.IDGenerator;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ActionPlanServiceImpl implements ActionPlanService {

    @Autowired
    private ActionPlanRepository actionPlanRepository;
    
    @Autowired
    private IncidentRepository incidentRepository;
    
    @Autowired
    private NotificationService notificationService;
    
    @Autowired
    private IDGenerator idGenerator;

    @Override
    @Transactional
    public ActionPlanDTO createActionPlan(ActionPlanRequest request) {
        // Verify that the related incident exists
        incidentRepository.findByIncidentId(request.getRelatedIncidentId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Related incident not found with id: " + request.getRelatedIncidentId()));
        
        ActionPlan actionPlan = new ActionPlan();
        actionPlan.setActionPlanId(idGenerator.generateActionPlanId());
        actionPlan.setTitle(request.getTitle());
        actionPlan.setDescription(request.getDescription());
        actionPlan.setType(request.getType());
        actionPlan.setStatus(request.getStatus());
        actionPlan.setProgress(request.getProgress());
        actionPlan.setRelatedIncidentId(request.getRelatedIncidentId());
        actionPlan.setAssignedTo(request.getAssignedTo());
        actionPlan.setDueDate(request.getDueDate());
        
        ActionPlan savedActionPlan = actionPlanRepository.save(actionPlan);
        
        // Create notification for the new action plan
        notificationService.createNotification(
            "action_plan_created",
            "Nouveau plan d'action " + savedActionPlan.getActionPlanId() + ": " + savedActionPlan.getTitle(),
            "Un nouveau plan d'action a été créé pour l'incident " + savedActionPlan.getRelatedIncidentId(),
            "/action-plans/" + savedActionPlan.getActionPlanId(),
            savedActionPlan.getActionPlanId()
        );
        
        return mapToDTO(savedActionPlan);
    }

    @Override
    public ActionPlanDTO getActionPlanById(String actionPlanId) {
        ActionPlan actionPlan = actionPlanRepository.findByActionPlanId(actionPlanId)
                .orElseThrow(() -> new ResourceNotFoundException("Action plan not found with id: " + actionPlanId));
        return mapToDTO(actionPlan);
    }

    @Override
    public List<ActionPlanDTO> getAllActionPlans() {
        return actionPlanRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ActionPlanDTO> getActionPlansByStatus(String status) {
        return actionPlanRepository.findByStatus(status).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ActionPlanDTO> getActionPlansByType(String type) {
        return actionPlanRepository.findByType(type).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ActionPlanDTO> getActionPlansByRelatedIncident(String incidentId) {
        return actionPlanRepository.findByRelatedIncidentId(incidentId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ActionPlanDTO updateActionPlan(String actionPlanId, ActionPlanRequest request) {
        ActionPlan actionPlan = actionPlanRepository.findByActionPlanId(actionPlanId)
                .orElseThrow(() -> new ResourceNotFoundException("Action plan not found with id: " + actionPlanId));
        
        // Verify that the related incident exists
        if (!actionPlan.getRelatedIncidentId().equals(request.getRelatedIncidentId())) {
            incidentRepository.findByIncidentId(request.getRelatedIncidentId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Related incident not found with id: " + request.getRelatedIncidentId()));
        }
        
        int oldProgress = actionPlan.getProgress();
        
        actionPlan.setTitle(request.getTitle());
        actionPlan.setDescription(request.getDescription());
        actionPlan.setType(request.getType());
        actionPlan.setStatus(request.getStatus());
        actionPlan.setProgress(request.getProgress());
        actionPlan.setRelatedIncidentId(request.getRelatedIncidentId());
        actionPlan.setAssignedTo(request.getAssignedTo());
        actionPlan.setDueDate(request.getDueDate());
        
        ActionPlan updatedActionPlan = actionPlanRepository.save(actionPlan);
        
        // Create notification for the updated action plan
        String progressInfo = oldProgress != updatedActionPlan.getProgress() 
                ? "La progression a été mise à jour de " + oldProgress + "% à " + updatedActionPlan.getProgress() + "%."
                : "";
        
        notificationService.createNotification(
            "action_plan_updated",
            "Mise à jour du plan d'action " + updatedActionPlan.getActionPlanId() + ": " + updatedActionPlan.getTitle(),
            "Le plan d'action a été mis à jour. " + progressInfo,
            "/action-plans/" + updatedActionPlan.getActionPlanId(),
            updatedActionPlan.getActionPlanId()
        );
        
        return mapToDTO(updatedActionPlan);
    }

    @Override
    @Transactional
    public ActionPlanDTO updateActionPlanProgress(String actionPlanId, int progress) {
        ActionPlan actionPlan = actionPlanRepository.findByActionPlanId(actionPlanId)
                .orElseThrow(() -> new ResourceNotFoundException("Action plan not found with id: " + actionPlanId));
        
        int oldProgress = actionPlan.getProgress();
        actionPlan.setProgress(progress);
        
        if (progress == 100) {
            actionPlan.setStatus("Terminé");
        } else if (progress > 0 && "Planifié".equals(actionPlan.getStatus())) {
            actionPlan.setStatus("En cours");
        }
        
        ActionPlan updatedActionPlan = actionPlanRepository.save(actionPlan);
        
        // Create notification for the progress update
        notificationService.createNotification(
            "action_plan_updated",
            "Progression du plan d'action " + updatedActionPlan.getActionPlanId() + " mise à jour",
            "La progression a été mise à jour de " + oldProgress + "% à " + updatedActionPlan.getProgress() + "%.",
            "/action-plans/" + updatedActionPlan.getActionPlanId(),
            updatedActionPlan.getActionPlanId()
        );
        
        return mapToDTO(updatedActionPlan);
    }

    @Override
    @Transactional
    public void deleteActionPlan(String actionPlanId) {
        ActionPlan actionPlan = actionPlanRepository.findByActionPlanId(actionPlanId)
                .orElseThrow(() -> new ResourceNotFoundException("Action plan not found with id: " + actionPlanId));
        
        actionPlanRepository.delete(actionPlan);
    }
    
    private ActionPlanDTO mapToDTO(ActionPlan actionPlan) {
        return new ActionPlanDTO(
            actionPlan.getActionPlanId(),
            actionPlan.getTitle(),
            actionPlan.getDescription(),
            actionPlan.getType(),
            actionPlan.getStatus(),
            actionPlan.getProgress(),
            actionPlan.getRelatedIncidentId(),
            actionPlan.getAssignedTo(),
            actionPlan.getDueDate(),
            actionPlan.getCreatedAt(),
            actionPlan.getUpdatedAt()
        );
    }
}
