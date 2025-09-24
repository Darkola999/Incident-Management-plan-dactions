package com.incidentmanagement.app.controller;

import com.incidentmanagement.app.dto.ActionPlanDTO;
import com.incidentmanagement.app.dto.request.ActionPlanRequest;
import com.incidentmanagement.app.dto.response.ApiResponse;
import com.incidentmanagement.app.service.ActionPlanService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/action-plans")
@CrossOrigin(origins = "*")
public class ActionPlanController {

    @Autowired
    private ActionPlanService actionPlanService;

    @PostMapping
    public ResponseEntity<ApiResponse<ActionPlanDTO>> createActionPlan(@Valid @RequestBody ActionPlanRequest request) {
        ActionPlanDTO actionPlan = actionPlanService.createActionPlan(request);
        return new ResponseEntity<>(
                ApiResponse.success("Action plan created successfully", actionPlan),
                HttpStatus.CREATED
        );
    }

    @GetMapping("/{actionPlanId}")
    public ResponseEntity<ApiResponse<ActionPlanDTO>> getActionPlanById(@PathVariable String actionPlanId) {
        ActionPlanDTO actionPlan = actionPlanService.getActionPlanById(actionPlanId);
        return ResponseEntity.ok(ApiResponse.success("Action plan retrieved successfully", actionPlan));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ActionPlanDTO>>> getAllActionPlans(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String relatedIncidentId
    ) {
        List<ActionPlanDTO> actionPlans;
        
        if (status != null) {
            actionPlans = actionPlanService.getActionPlansByStatus(status);
        } else if (type != null) {
            actionPlans = actionPlanService.getActionPlansByType(type);
        } else if (relatedIncidentId != null) {
            actionPlans = actionPlanService.getActionPlansByRelatedIncident(relatedIncidentId);
        } else {
            actionPlans = actionPlanService.getAllActionPlans();
        }
        
        return ResponseEntity.ok(ApiResponse.success("Action plans retrieved successfully", actionPlans));
    }

    @PutMapping("/{actionPlanId}")
    public ResponseEntity<ApiResponse<ActionPlanDTO>> updateActionPlan(
            @PathVariable String actionPlanId,
            @Valid @RequestBody ActionPlanRequest request
    ) {
        ActionPlanDTO actionPlan = actionPlanService.updateActionPlan(actionPlanId, request);
        return ResponseEntity.ok(ApiResponse.success("Action plan updated successfully", actionPlan));
    }

    @PatchMapping("/{actionPlanId}/progress")
    public ResponseEntity<ApiResponse<ActionPlanDTO>> updateActionPlanProgress(
            @PathVariable String actionPlanId,
            @RequestParam int progress
    ) {
        ActionPlanDTO actionPlan = actionPlanService.updateActionPlanProgress(actionPlanId, progress);
        return ResponseEntity.ok(ApiResponse.success("Action plan progress updated successfully", actionPlan));
    }

    @DeleteMapping("/{actionPlanId}")
    public ResponseEntity<ApiResponse<Void>> deleteActionPlan(@PathVariable String actionPlanId) {
        actionPlanService.deleteActionPlan(actionPlanId);
        return ResponseEntity.ok(ApiResponse.success("Action plan deleted successfully", null));
    }
}
