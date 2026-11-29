package com.careercompass.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "weekly_learning_reports")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WeeklyLearningReport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;
    private String careerId;
    private LocalDate weekStartDate;
    private Integer tasksCompleted;
    private Integer hoursSpent;
    private Integer consistencyPercentage;

    @Column(columnDefinition = "TEXT")
    private String skillsPracticed;

    @Column(columnDefinition = "TEXT")
    private String nextWeekGoals;

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
