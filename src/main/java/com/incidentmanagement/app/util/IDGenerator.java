package com.incidentmanagement.app.util;

import org.springframework.stereotype.Component;

import java.util.concurrent.atomic.AtomicInteger;

@Component
public class IDGenerator {
    private final AtomicInteger incidentCounter = new AtomicInteger(1);
    private final AtomicInteger actionPlanCounter = new AtomicInteger(1);
    private final AtomicInteger notificationCounter = new AtomicInteger(1);

    public String generateIncidentId() {
        return String.format("INC-%03d", incidentCounter.getAndIncrement());
    }

    public String generateActionPlanId() {
        return String.format("AP-%03d", actionPlanCounter.getAndIncrement());
    }

    public String generateNotificationId() {
        return String.format("N%d", notificationCounter.getAndIncrement());
    }
}
