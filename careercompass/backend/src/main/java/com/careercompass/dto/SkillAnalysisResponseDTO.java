package com.careercompass.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SkillAnalysisResponseDTO {
    private Long id;
    private Long studentId;
    private String targetCareer;
    private Integer totalExistingSkills;
    private Integer totalRequiredSkills;
    private Integer strongSkillsCount;
    private Integer improveSkillsCount;
    private Integer missingSkillsCount;
    
    private List<SkillDetail> strongSkills;
    private List<SkillDetail> improveSkills;
    private List<SkillDetail> missingSkills;
    private List<PriorityGapItem> priorityLearnNext;
    private Boolean demoMode;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SkillDetail {
        private String name;
        private Integer userLevel; // 0-100
        private Integer requiredLevel; // 0-100
        private String status; // Strong, Improve, Missing
        private Integer gapPts;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PriorityGapItem {
        private Integer rank;
        private String skillName;
        private String reason;
    }
}
