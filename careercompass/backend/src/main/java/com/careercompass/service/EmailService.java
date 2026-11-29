package com.careercompass.service;

import com.careercompass.entity.Student;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    @Autowired(required = false)
    private JavaMailSender mailSender;

    @Value("${admin.email:admin@careercompass.ai}")
    private String adminEmail;

    @Async
    public void sendAdminNotification(Student user, String actionType) {
        String userRole = user.getUserType() != null ? user.getUserType().toUpperCase() : "STUDENT";
        String timeStr = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));

        String subject = String.format("[CareerCompass Admin Alert] %s Notification: %s (%s)",
                actionType, user.getName(), userRole);

        StringBuilder body = new StringBuilder();
        body.append("=== CAREERCOMPASS AI ADMIN NOTIFICATION ===\n\n");
        body.append("Event: ").append(actionType).append("\n");
        body.append("Timestamp: ").append(timeStr).append("\n");
        body.append("User Role: ").append(userRole).append("\n\n");

        body.append("--- USER DETAILS ---\n");
        body.append("Full Name: ").append(user.getName()).append("\n");
        body.append("Email Address: ").append(user.getEmail()).append("\n");

        if ("PROFESSIONAL".equalsIgnoreCase(userRole)) {
            body.append("Company: ").append(user.getCompany() != null ? user.getCompany() : "N/A").append("\n");
            body.append("Designation: ").append(user.getDesignation() != null ? user.getDesignation() : "N/A").append("\n");
            body.append("Experience: ").append(user.getYearsOfExperience() != null ? user.getYearsOfExperience() + " Years" : "N/A").append("\n");
        } else {
            body.append("College: ").append(user.getCollege() != null ? user.getCollege() : "N/A").append("\n");
            body.append("Degree: ").append(user.getDegree() != null ? user.getDegree() : "N/A").append("\n");
            body.append("Branch: ").append(user.getBranch() != null ? user.getBranch() : "N/A").append("\n");
            body.append("Current Year: ").append(user.getCurrentYear() != null ? user.getCurrentYear() : "N/A").append("\n");
        }

        body.append("Technical Skills: ").append(user.getTechnicalSkills() != null ? user.getTechnicalSkills() : "N/A").append("\n");
        body.append("Career Goal: ").append(user.getCareerGoal() != null ? user.getCareerGoal() : "N/A").append("\n\n");
        body.append("System: CareerCompass AI Platform Notification Service\n");

        log.info("Sending Admin Email Notification to [{}] for user: {}", adminEmail, user.getEmail());
        log.info("\n--- EMAIL CONTENT SENT TO ADMIN ---\nSubject: {}\n{}\n-----------------------------------", subject, body.toString());

        if (mailSender != null) {
            try {
                SimpleMailMessage message = new SimpleMailMessage();
                message.setTo(adminEmail);
                message.setSubject(subject);
                message.setText(body.toString());
                mailSender.send(message);
                log.info("Admin Email successfully dispatched to {}", adminEmail);
            } catch (Exception ex) {
                log.warn("SMTP dispatch failed (check spring.mail settings). Logged email event to console: {}", ex.getMessage());
            }
        }
    }
}
