-- Create database if not exists
CREATE DATABASE IF NOT EXISTS incident_management;
USE incident_management;

-- Create incidents table
CREATE TABLE IF NOT EXISTS incidents (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    incident_id VARCHAR(50) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    severity ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') NOT NULL DEFAULT 'MEDIUM',
    status ENUM('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED') NOT NULL DEFAULT 'OPEN',
    type ENUM('TECHNICAL', 'NETWORK', 'SECURITY', 'PERFORMANCE', 'OTHER') NOT NULL DEFAULT 'TECHNICAL',
    priority ENUM('LOW', 'MEDIUM', 'HIGH', 'URGENT') NOT NULL DEFAULT 'MEDIUM',
    assigned_to VARCHAR(100),
    reporter VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP NULL,
    estimated_resolution TIMESTAMP NULL,
    impact_level ENUM('MINIMAL', 'MODERATE', 'SIGNIFICANT', 'SEVERE') DEFAULT 'MODERATE',
    affected_systems TEXT,
    resolution_notes TEXT,
    INDEX idx_incident_id (incident_id),
    INDEX idx_status (status),
    INDEX idx_severity (severity),
    INDEX idx_type (type),
    INDEX idx_created_at (created_at),
    INDEX idx_assigned_to (assigned_to)
);

-- Create action_plans table
CREATE TABLE IF NOT EXISTS action_plans (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    plan_id VARCHAR(50) UNIQUE NOT NULL,
    incident_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('DRAFT', 'ACTIVE', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'DRAFT',
    priority ENUM('LOW', 'MEDIUM', 'HIGH', 'URGENT') NOT NULL DEFAULT 'MEDIUM',
    assigned_to VARCHAR(100),
    created_by VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    due_date TIMESTAMP NULL,
    completed_at TIMESTAMP NULL,
    estimated_hours DECIMAL(5,2),
    actual_hours DECIMAL(5,2),
    steps TEXT,
    resources_required TEXT,
    success_criteria TEXT,
    FOREIGN KEY (incident_id) REFERENCES incidents(id) ON DELETE CASCADE,
    INDEX idx_plan_id (plan_id),
    INDEX idx_incident_id (incident_id),
    INDEX idx_status (status),
    INDEX idx_assigned_to (assigned_to),
    INDEX idx_due_date (due_date)
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    notification_id VARCHAR(50) UNIQUE NOT NULL,
    incident_id BIGINT,
    action_plan_id BIGINT,
    type ENUM('INCIDENT_CREATED', 'INCIDENT_UPDATED', 'INCIDENT_RESOLVED', 'ACTION_PLAN_CREATED', 'ACTION_PLAN_COMPLETED', 'ESCALATION', 'REMINDER') NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT,
    recipient VARCHAR(100) NOT NULL,
    status ENUM('PENDING', 'SENT', 'DELIVERED', 'FAILED') NOT NULL DEFAULT 'PENDING',
    channel ENUM('EMAIL', 'SMS', 'PUSH', 'SLACK', 'TEAMS') NOT NULL DEFAULT 'EMAIL',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    sent_at TIMESTAMP NULL,
    delivered_at TIMESTAMP NULL,
    retry_count INT DEFAULT 0,
    metadata JSON,
    FOREIGN KEY (incident_id) REFERENCES incidents(id) ON DELETE CASCADE,
    FOREIGN KEY (action_plan_id) REFERENCES action_plans(id) ON DELETE CASCADE,
    INDEX idx_notification_id (notification_id),
    INDEX idx_incident_id (incident_id),
    INDEX idx_action_plan_id (action_plan_id),
    INDEX idx_recipient (recipient),
    INDEX idx_status (status),
    INDEX idx_type (type),
    INDEX idx_created_at (created_at)
);

-- Create incident_history table for audit trail
CREATE TABLE IF NOT EXISTS incident_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    incident_id BIGINT NOT NULL,
    field_name VARCHAR(100) NOT NULL,
    old_value TEXT,
    new_value TEXT,
    changed_by VARCHAR(100) NOT NULL,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    change_reason VARCHAR(255),
    FOREIGN KEY (incident_id) REFERENCES incidents(id) ON DELETE CASCADE,
    INDEX idx_incident_id (incident_id),
    INDEX idx_changed_at (changed_at),
    INDEX idx_changed_by (changed_by)
);

-- Create system_status table for monitoring
CREATE TABLE IF NOT EXISTS system_status (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    service_name VARCHAR(100) NOT NULL,
    status ENUM('OPERATIONAL', 'DEGRADED', 'PARTIAL_OUTAGE', 'MAJOR_OUTAGE') NOT NULL DEFAULT 'OPERATIONAL',
    description TEXT,
    last_checked TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    response_time_ms INT,
    uptime_percentage DECIMAL(5,2) DEFAULT 100.00,
    incident_id BIGINT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (incident_id) REFERENCES incidents(id) ON DELETE SET NULL,
    INDEX idx_service_name (service_name),
    INDEX idx_status (status),
    INDEX idx_last_checked (last_checked)
);

-- Create users table for basic user management
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('ADMIN', 'MANAGER', 'TECHNICIAN', 'VIEWER') NOT NULL DEFAULT 'VIEWER',
    department VARCHAR(100),
    phone VARCHAR(20),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_is_active (is_active)
);
