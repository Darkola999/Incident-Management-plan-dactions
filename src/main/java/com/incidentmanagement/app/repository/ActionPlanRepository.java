package com.incidentmanagement.app.repository;

import com.incidentmanagement.app.model.ActionPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ActionPlanRepository extends JpaRepository<ActionPlan, Long> {
    
    Optional<ActionPlan> findByActionPlanId(String actionPlanId);
    
    List<ActionPlan> findByRelatedIncidentId(String relatedIncidentId);
    
    List<ActionPlan> findByStatus(String status);
    
    List<ActionPlan> findByType(String type);
    
    List<ActionPlan> findByAssignedTo(String assignedTo);
}
