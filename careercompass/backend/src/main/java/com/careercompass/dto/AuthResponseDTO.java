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
public class AuthResponseDTO {
    private String token;
    private String message;
    private Long id;
    private String name;
    private String email;
    private String userType; // STUDENT or PROFESSIONAL

    private String college;
    private String degree;
    private String branch;
    private String currentYear;

    private String company;
    private String designation;
    private Integer yearsOfExperience;

    private List<String> technicalSkills;
    private List<String> interests;
    private String skillLevel;
    private String careerGoal;
    private Integer readinessScore;
}
