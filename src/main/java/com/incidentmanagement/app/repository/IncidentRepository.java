package com.incidentmanagement.app.repository;

import com.incidentmanagement.app.model.Incident;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface IncidentRepository extends JpaRepository<Incident, Long> {
    
    Optional<Incident> findByIncidentId(String incidentId);
    
    List<Incident> findByStatus(String status);
    
    List<Incident> findByType(String type);
    
    List<Incident> findByPriority(String priority);
    
    List<Incident> findByAssignedTo(String assignedTo);
}
