package com.incidentmanagement.app.util;

import org.springframework.stereotype.Component;

import java.time.Duration;
import java.time.LocalDateTime;

@Component
public class TimeFormatter {

    public String formatRelativeTime(LocalDateTime dateTime) {
        LocalDateTime now = LocalDateTime.now();
        Duration duration = Duration.between(dateTime, now);
        
        long seconds = duration.getSeconds();
        
        if (seconds < 60) {
            return "À l'instant";
        } else if (seconds < 3600) {
            long minutes = seconds / 60;
            return "Il y a " + minutes + (minutes == 1 ? " minute" : " minutes");
        } else if (seconds < 86400) {
            long hours = seconds / 3600;
            return "Il y a " + hours + (hours == 1 ? " heure" : " heures");
        } else if (seconds < 604800) {
            long days = seconds / 86400;
            return "Il y a " + days + (days == 1 ? " jour" : " jours");
        } else if (seconds < 2592000) {
            long weeks = seconds / 604800;
            return "Il y a " + weeks + (weeks == 1 ? " semaine" : " semaines");
        } else if (seconds < 31536000) {
            long months = seconds / 2592000;
            return "Il y a " + months + (months == 1 ? " mois" : " mois");
        } else {
            long years = seconds / 31536000;
            return "Il y a " + years + (years == 1 ? " an" : " ans");
        }
    }
}
