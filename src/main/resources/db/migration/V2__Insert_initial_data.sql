-- Insert initial users
INSERT INTO users (username, email, full_name, role, department, phone) VALUES
('admin', 'admin@company.com', 'System Administrator', 'ADMIN', 'IT', '+1-555-0001'),
('john.doe', 'john.doe@company.com', 'John Doe', 'MANAGER', 'IT Operations', '+1-555-0002'),
('jane.smith', 'jane.smith@company.com', 'Jane Smith', 'TECHNICIAN', 'Network Team', '+1-555-0003'),
('mike.wilson', 'mike.wilson@company.com', 'Mike Wilson', 'TECHNICIAN', 'Security Team', '+1-555-0004'),
('sarah.johnson', 'sarah.johnson@company.com', 'Sarah Johnson', 'TECHNICIAN', 'Database Team', '+1-555-0005'),
('viewer.user', 'viewer@company.com', 'Viewer User', 'VIEWER', 'Support', '+1-555-0006');

-- Insert initial system services
INSERT INTO system_status (service_name, status, description, response_time_ms, uptime_percentage) VALUES
('Web Application', 'OPERATIONAL', 'Main web application is running normally', 150, 99.95),
('Database Server', 'OPERATIONAL', 'Primary database server is healthy', 25, 99.98),
('API Gateway', 'OPERATIONAL', 'API gateway is processing requests normally', 75, 99.92),
('Authentication Service', 'OPERATIONAL', 'User authentication service is available', 100, 99.89),
('File Storage', 'OPERATIONAL', 'File storage system is accessible', 200, 99.85),
('Email Service', 'DEGRADED', 'Email service experiencing minor delays', 500, 98.50),
('Monitoring System', 'OPERATIONAL', 'System monitoring is active', 50, 99.99),
('Backup Service', 'OPERATIONAL', 'Backup service is running scheduled tasks', 300, 99.80);

-- Insert sample incidents
INSERT INTO incidents (incident_id, title, description, severity, status, type, priority, assigned_to, reporter, estimated_resolution, impact_level, affected_systems) VALUES
('INC-2024-001', 'Database Connection Timeout', 'Users experiencing slow response times due to database connection issues', 'HIGH', 'IN_PROGRESS', 'TECHNICAL', 'HIGH', 'sarah.johnson', 'john.doe', DATE_ADD(NOW(), INTERVAL 4 HOUR), 'SIGNIFICANT', 'Database Server, Web Application'),
('INC-2024-002', 'Email Service Degradation', 'Email delivery delays reported by multiple users', 'MEDIUM', 'OPEN', 'TECHNICAL', 'MEDIUM', 'mike.wilson', 'jane.smith', DATE_ADD(NOW(), INTERVAL 2 HOUR), 'MODERATE', 'Email Service'),
('INC-2024-003', 'Network Connectivity Issues', 'Intermittent network connectivity in Building A', 'HIGH', 'RESOLVED', 'NETWORK', 'HIGH', 'jane.smith', 'admin', NOW(), 'SIGNIFICANT', 'Network Infrastructure'),
('INC-2024-004', 'Security Alert - Suspicious Login Attempts', 'Multiple failed login attempts detected from unknown IP addresses', 'CRITICAL', 'IN_PROGRESS', 'SECURITY', 'URGENT', 'mike.wilson', 'admin', DATE_ADD(NOW(), INTERVAL 1 HOUR), 'SEVERE', 'Authentication Service'),
('INC-2024-005', 'File Upload Performance Issue', 'File upload functionality is slower than usual', 'LOW', 'OPEN', 'PERFORMANCE', 'LOW', 'sarah.johnson', 'viewer.user', DATE_ADD(NOW(), INTERVAL 8 HOUR), 'MINIMAL', 'File Storage');

-- Insert sample action plans
INSERT INTO action_plans (plan_id, incident_id, title, description, status, priority, assigned_to, created_by, due_date, estimated_hours, steps, resources_required, success_criteria) VALUES
('AP-2024-001', 1, 'Database Performance Optimization', 'Optimize database queries and connection pool settings', 'ACTIVE', 'HIGH', 'sarah.johnson', 'john.doe', DATE_ADD(NOW(), INTERVAL 3 HOUR), 4.0, 
'1. Analyze slow query logs\n2. Optimize connection pool settings\n3. Review and optimize problematic queries\n4. Monitor performance improvements', 
'Database access, Performance monitoring tools', 
'Response time under 200ms, Connection timeout resolved'),

('AP-2024-002', 2, 'Email Service Investigation', 'Investigate and resolve email delivery delays', 'ACTIVE', 'MEDIUM', 'mike.wilson', 'jane.smith', DATE_ADD(NOW(), INTERVAL 2 HOUR), 2.5,
'1. Check email server logs\n2. Verify SMTP configuration\n3. Test email delivery\n4. Monitor queue status',
'Email server access, SMTP configuration',
'Email delivery time under 30 seconds'),

('AP-2024-003', 4, 'Security Incident Response', 'Investigate and mitigate suspicious login attempts', 'ACTIVE', 'URGENT', 'mike.wilson', 'admin', DATE_ADD(NOW(), INTERVAL 30 MINUTE), 1.5,
'1. Block suspicious IP addresses\n2. Review authentication logs\n3. Check for compromised accounts\n4. Implement additional security measures',
'Security tools, Log analysis access, Firewall configuration',
'Suspicious activity blocked, No compromised accounts found');

-- Insert sample notifications
INSERT INTO notifications (notification_id, incident_id, action_plan_id, type, title, message, recipient, status, channel) VALUES
('NOT-2024-001', 1, NULL, 'INCIDENT_CREATED', 'New High Priority Incident', 'A new high priority incident has been created: Database Connection Timeout', 'john.doe', 'SENT', 'EMAIL'),
('NOT-2024-002', 1, 1, 'ACTION_PLAN_CREATED', 'Action Plan Created', 'An action plan has been created for incident INC-2024-001', 'sarah.johnson', 'SENT', 'EMAIL'),
('NOT-2024-003', 4, NULL, 'INCIDENT_CREATED', 'Critical Security Incident', 'URGENT: Security incident detected - Suspicious Login Attempts', 'admin', 'SENT', 'EMAIL'),
('NOT-2024-004', 4, NULL, 'ESCALATION', 'Security Incident Escalation', 'Critical security incident requires immediate attention', 'mike.wilson', 'SENT', 'PUSH'),
('NOT-2024-005', 2, NULL, 'INCIDENT_UPDATED', 'Incident Status Updated', 'Incident INC-2024-002 status has been updated', 'jane.smith', 'PENDING', 'EMAIL');

-- Insert sample incident history
INSERT INTO incident_history (incident_id, field_name, old_value, new_value, changed_by, change_reason) VALUES
(1, 'status', 'OPEN', 'IN_PROGRESS', 'john.doe', 'Assigned to technician for investigation'),
(1, 'assigned_to', NULL, 'sarah.johnson', 'john.doe', 'Assigned to database specialist'),
(3, 'status', 'IN_PROGRESS', 'RESOLVED', 'jane.smith', 'Network connectivity restored'),
(4, 'severity', 'HIGH', 'CRITICAL', 'admin', 'Escalated due to security implications'),
(4, 'assigned_to', NULL, 'mike.wilson', 'admin', 'Assigned to security specialist');
