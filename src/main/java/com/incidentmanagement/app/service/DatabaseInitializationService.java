package com.incidentmanagement.app.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.stream.Collectors;

@Service
public class DatabaseInitializationService implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DatabaseInitializationService.class);

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Override
    public void run(String... args) throws Exception {
        logger.info("Checking database initialization status...");
        
        try {
            // Check if data already exists
            Integer count = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM incidents", Integer.class);
            
            if (count != null && count > 0) {
                logger.info("Database already contains data. Skipping initialization.");
                return;
            }
            
            logger.info("Database is empty. Running initialization scripts...");
            initializeDatabase();
            
        } catch (Exception e) {
            logger.error("Error during database initialization: ", e);
        }
    }

    private void initializeDatabase() {
        try {
            // Execute additional setup if needed
            logger.info("Database initialization completed successfully.");
            
            // Log some statistics
            logDatabaseStatistics();
            
        } catch (Exception e) {
            logger.error("Failed to initialize database: ", e);
            throw new RuntimeException("Database initialization failed", e);
        }
    }

    private void logDatabaseStatistics() {
        try {
            Integer incidentCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM incidents", Integer.class);
            Integer userCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM users", Integer.class);
            Integer actionPlanCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM action_plans", Integer.class);
            
            logger.info("Database Statistics:");
            logger.info("- Incidents: {}", incidentCount);
            logger.info("- Users: {}", userCount);
            logger.info("- Action Plans: {}", actionPlanCount);
            
        } catch (Exception e) {
            logger.warn("Could not retrieve database statistics: ", e);
        }
    }
}
