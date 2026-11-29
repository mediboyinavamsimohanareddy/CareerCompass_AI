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
public class RoadmapGenerateRequestDTO {
    private Long studentId;
    private String careerId;
    private String targetCareer;
    private Integer durationWeeks;
    private Integer weeklyHours;
}
