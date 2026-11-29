package com.careercompass.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "career_recommendations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CareerRecommendation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;
    private String careerTitle;

    @Column(columnDefinition = "TEXT")
    private String description;

    private Integer matchPercentage;

    @Column(columnDefinition = "TEXT")
    private String requiredSkills;

    @Column(columnDefinition = "TEXT")
    private String existingSkills;

    @Column(columnDefinition = "TEXT")
    private String skillsToDevelop;

    @Column(columnDefinition = "TEXT")
    private String whyItMatches;

    private String suggestedNextAction;

    private Boolean isSelected;

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        if (this.isSelected == null) this.isSelected = false;
    }
}
