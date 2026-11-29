package com.careercompass.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "students")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    private String password;

    private String userType; // "STUDENT" or "PROFESSIONAL"

    // Student fields
    private String college;
    private String degree;
    private String branch;
    private String currentYear;
    private Integer graduationYear;

    // Professional fields
    private String company;
    private String designation;
    private Integer yearsOfExperience;

    @Column(columnDefinition = "TEXT")
    private String technicalSkills; // comma-separated list

    @Column(columnDefinition = "TEXT")
    private String interests; // comma-separated list

    private String skillLevel; // beginner/intermediate/advanced
    private String preferredCareerDomain;
    private String careerGoal;

    private Integer readinessScore; // 0 to 100

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        if (this.readinessScore == null) this.readinessScore = 72;
        if (this.userType == null) this.userType = "STUDENT";
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
