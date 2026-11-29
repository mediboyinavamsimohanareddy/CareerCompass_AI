package com.careercompass.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "skill_gap_analyses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SkillGapAnalysis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;
    private String targetCareer;

    private Integer totalExistingSkills;
    private Integer totalRequiredSkills;
    private Integer strongSkillsCount;
    private Integer improveSkillsCount;
    private Integer missingSkillsCount;

    @Column(columnDefinition = "TEXT")
    private String gapBreakdownJson; // JSON detailing strong, improve, missing skills and priority list

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
