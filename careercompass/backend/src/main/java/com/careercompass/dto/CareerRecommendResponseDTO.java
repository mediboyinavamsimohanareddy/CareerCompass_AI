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
public class CareerRecommendResponseDTO {
    private Long id;
    private String careerId;
    private String careerTitle;
    private String title;
    private String careerName;
    private String description;
    private Integer matchPercentage;
    private List<String> jobRoles;
    private List<String> technologies;
    private List<String> techStack;
    private List<String> requiredSkills;
    private List<String> existingSkills;
    private List<String> skillsToDevelop;
    private String whyItMatches;
    private String suggestedNextAction;
    private Boolean isSelected;
    private Boolean demoMode;
}
