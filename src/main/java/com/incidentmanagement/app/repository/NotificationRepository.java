package com.incidentmanagement.app.repository;

import com.incidentmanagement.app.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    
    List<Notification> findByReadOrderByCreatedAtDesc(boolean read);
    
    List<Notification> findByRelatedId(String relatedId);
    
    List<Notification> findByTypeOrderByCreatedAtDesc(String type);
    
    List<Notification> findAllByOrderByCreatedAtDesc();
}
