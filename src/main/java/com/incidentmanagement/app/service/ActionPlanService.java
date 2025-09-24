package com.incidentmanagement.app.service;

import com.incidentmanagement.app.dto.ActionPlanDTO;
import com.incidentmanagement.app.dto.request.ActionPlanRequest;
import java.util.List;

public interface ActionPlanService {
    ActionPlanDTO createActionPlan(ActionPlanRequest request);
    
    ActionPlanDTO getActionPlanById(String actionPlanId);
    
    List<ActionPlanDTO> getAllActionPlans();
    
    List<ActionPlanDTO> getActionPlansByStatus(String status);
    
    List<ActionPlanDTO> getActionPlansByType(String type);
    
    List<ActionPlanDTO> getActionPlansByRelatedIncident(String incidentId);
    
    ActionPlanDTO updateActionPlan(String actionPlanId, ActionPlanRequest request);
    
    ActionPlanDTO updateActionPlanProgress(String actionPlanId, int progress);
    
    void deleteActionPlan(String actionPlanId);
}
