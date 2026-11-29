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
public class RegisterRequestDTO {
    private String name;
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

    private List<String> technicalSkills;
    private List<String> interests;
    private String skillLevel;
    private String preferredCareerDomain;
    private String careerGoal;
}
