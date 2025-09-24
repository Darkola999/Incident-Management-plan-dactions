-- Additional indexes for performance optimization
CREATE INDEX idx_incidents_composite ON incidents(status, severity, created_at);
CREATE INDEX idx_action_plans_composite ON action_plans(status, due_date, assigned_to);
CREATE INDEX idx_notifications_composite ON notifications(status, type, created_at);

-- Create stored procedure for incident statistics
DELIMITER //
CREATE PROCEDURE GetIncidentStatistics(
    IN start_date DATE,
    IN end_date DATE
)
BEGIN
    SELECT 
        COUNT(*) as total_incidents,
        SUM(CASE WHEN status = 'OPEN' THEN 1 ELSE 0 END) as open_incidents,
        SUM(CASE WHEN status = 'IN_PROGRESS' THEN 1 ELSE 0 END) as in_progress_incidents,
        SUM(CASE WHEN status = 'RESOLVED' THEN 1 ELSE 0 END) as resolved_incidents,
        SUM(CASE WHEN status = 'CLOSED' THEN 1 ELSE 0 END) as closed_incidents,
        SUM(CASE WHEN severity = 'CRITICAL' THEN 1 ELSE 0 END) as critical_incidents,
        SUM(CASE WHEN severity = 'HIGH' THEN 1 ELSE 0 END) as high_incidents,
        SUM(CASE WHEN severity = 'MEDIUM' THEN 1 ELSE 0 END) as medium_incidents,
        SUM(CASE WHEN severity = 'LOW' THEN 1 ELSE 0 END) as low_incidents,
        AVG(CASE 
            WHEN resolved_at IS NOT NULL 
            THEN TIMESTAMPDIFF(HOUR, created_at, resolved_at) 
            ELSE NULL 
        END) as avg_resolution_time_hours
    FROM incidents 
    WHERE DATE(created_at) BETWEEN start_date AND end_date;
END //
DELIMITER ;

-- Create stored procedure for system health check
DELIMITER //
CREATE PROCEDURE GetSystemHealthSummary()
BEGIN
    SELECT 
        service_name,
        status,
        response_time_ms,
        uptime_percentage,
        last_checked,
        CASE 
            WHEN status = 'OPERATIONAL' THEN 'Healthy'
            WHEN status = 'DEGRADED' THEN 'Warning'
            ELSE 'Critical'
        END as health_status
    FROM system_status 
    ORDER BY 
        CASE status
            WHEN 'MAJOR_OUTAGE' THEN 1
            WHEN 'PARTIAL_OUTAGE' THEN 2
            WHEN 'DEGRADED' THEN 3
            WHEN 'OPERATIONAL' THEN 4
        END,
        service_name;
END //
DELIMITER ;

-- Create view for incident dashboard
CREATE VIEW incident_dashboard AS
SELECT 
    i.incident_id,
    i.title,
    i.severity,
    i.status,
    i.type,
    i.assigned_to,
    i.created_at,
    i.estimated_resolution,
    COUNT(ap.id) as action_plan_count,
    CASE 
        WHEN i.estimated_resolution < NOW() AND i.status NOT IN ('RESOLVED', 'CLOSED') 
        THEN 'OVERDUE'
        ELSE 'ON_TIME'
    END as timeline_status
FROM incidents i
LEFT JOIN action_plans ap ON i.id = ap.incident_id
GROUP BY i.id, i.incident_id, i.title, i.severity, i.status, i.type, i.assigned_to, i.created_at, i.estimated_resolution;

-- Create view for action plan summary
CREATE VIEW action_plan_summary AS
SELECT 
    ap.plan_id,
    ap.title,
    ap.status,
    ap.priority,
    ap.assigned_to,
    ap.due_date,
    i.incident_id,
    i.title as incident_title,
    CASE 
        WHEN ap.due_date < NOW() AND ap.status NOT IN ('COMPLETED', 'CANCELLED') 
        THEN 'OVERDUE'
        ELSE 'ON_TIME'
    END as timeline_status
FROM action_plans ap
JOIN incidents i ON ap.incident_id = i.id;
