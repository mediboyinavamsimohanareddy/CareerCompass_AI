package com.careercompass.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RoadmapResponseDTO {
    private Long id;
    private Long studentId;
    private String targetCareer;
    private Integer durationWeeks;
    private Integer weeklyHours;
    private Integer completionPercentage;
    private List<RoadmapPhaseDTO> phases;
    private Boolean demoMode;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RoadmapPhaseDTO {
        private Integer phaseNumber;
        private String phaseTitle;
        private String weeksText; // e.g. "Weeks 1–3"
        private String status; // Completed, In progress, Locked
        private Boolean isLocked;
        private String progressSummary; // "3 of 3 tasks done"
        private List<RoadmapTaskDTO> tasks;
        private String milestone;
        private List<String> skillsCovered;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RoadmapTaskDTO {
        private Long id;
        private Integer weekNumber;
        private String title;
        private String description;
        private Boolean completed;
    }
}
