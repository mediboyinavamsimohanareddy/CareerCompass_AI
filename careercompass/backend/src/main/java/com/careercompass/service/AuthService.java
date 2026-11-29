package com.careercompass.service;

import com.careercompass.dto.AuthRequestDTO;
import com.careercompass.dto.AuthResponseDTO;
import com.careercompass.dto.RegisterRequestDTO;
import com.careercompass.entity.Student;
import com.careercompass.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final StudentRepository studentRepository;
    private final EmailService emailService;

    public AuthResponseDTO register(RegisterRequestDTO dto) {
        if (dto.getEmail() == null || dto.getEmail().trim().isEmpty()) {
            throw new IllegalArgumentException("Email address is required.");
        }

        Optional<Student> existing = studentRepository.findByEmail(dto.getEmail().trim());
        if (existing.isPresent()) {
            throw new IllegalArgumentException("An account with this email already exists.");
        }

        Student user = Student.builder()
                .name(dto.getName() != null ? dto.getName() : "Demo User")
                .email(dto.getEmail().trim())
                .password(dto.getPassword() != null ? dto.getPassword() : "password123")
                .userType(dto.getUserType() != null ? dto.getUserType().toUpperCase() : "STUDENT")
                .college(dto.getCollege())
                .degree(dto.getDegree())
                .branch(dto.getBranch())
                .currentYear(dto.getCurrentYear())
                .graduationYear(dto.getGraduationYear())
                .company(dto.getCompany())
                .designation(dto.getDesignation())
                .yearsOfExperience(dto.getYearsOfExperience())
                .technicalSkills(dto.getTechnicalSkills() != null ? String.join(",", dto.getTechnicalSkills()) : "Java,HTML,CSS,JavaScript,MySQL")
                .interests(dto.getInterests() != null ? String.join(",", dto.getInterests()) : "Software Development,Artificial Intelligence")
                .skillLevel(dto.getSkillLevel() != null ? dto.getSkillLevel() : "Intermediate")
                .preferredCareerDomain(dto.getPreferredCareerDomain() != null ? dto.getPreferredCareerDomain() : "Full Stack Web Development")
                .careerGoal(dto.getCareerGoal() != null ? dto.getCareerGoal() : "Full Stack Developer")
                .readinessScore(78)
                .build();

        Student saved = studentRepository.save(user);

        // Trigger Admin Email Notification
        emailService.sendAdminNotification(saved, "NEW USER REGISTRATION");

        return mapToAuthResponse(saved, "User registered successfully!");
    }

    public AuthResponseDTO login(AuthRequestDTO dto) {
        if (dto.getEmail() == null || dto.getEmail().trim().isEmpty()) {
            throw new IllegalArgumentException("Email is required.");
        }

        Optional<Student> userOpt = studentRepository.findByEmail(dto.getEmail().trim());

        if (userOpt.isEmpty()) {
            // Auto register demo fallback user if not existing
            RegisterRequestDTO autoReg = RegisterRequestDTO.builder()
                    .name(dto.getEmail().split("@")[0])
                    .email(dto.getEmail().trim())
                    .password(dto.getPassword())
                    .userType(dto.getUserType() != null ? dto.getUserType() : "STUDENT")
                    .college("VNR Vignana Jyothi Institute")
                    .company("Tech Solutions")
                    .designation("Software Engineer")
                    .build();
            return register(autoReg);
        }

        Student user = userOpt.get();

        // Check password if provided
        if (dto.getPassword() != null && user.getPassword() != null && !dto.getPassword().equalsIgnoreCase(user.getPassword())) {
            throw new IllegalArgumentException("Invalid password. Please check your credentials.");
        }

        // Trigger Admin Email Notification
        emailService.sendAdminNotification(user, "USER LOGIN");

        return mapToAuthResponse(user, "Login successful!");
    }

    private AuthResponseDTO mapToAuthResponse(Student s, String msg) {
        List<String> techSkills = s.getTechnicalSkills() != null && !s.getTechnicalSkills().trim().isEmpty()
                ? Arrays.stream(s.getTechnicalSkills().split(",")).map(String::trim).collect(Collectors.toList())
                : Collections.emptyList();

        List<String> interests = s.getInterests() != null && !s.getInterests().trim().isEmpty()
                ? Arrays.stream(s.getInterests().split(",")).map(String::trim).collect(Collectors.toList())
                : Collections.emptyList();

        return AuthResponseDTO.builder()
                .token("jwt-demo-token-" + s.getId() + "-" + System.currentTimeMillis())
                .message(msg)
                .id(s.getId())
                .name(s.getName())
                .email(s.getEmail())
                .userType(s.getUserType())
                .college(s.getCollege())
                .degree(s.getDegree())
                .branch(s.getBranch())
                .currentYear(s.getCurrentYear())
                .company(s.getCompany())
                .designation(s.getDesignation())
                .yearsOfExperience(s.getYearsOfExperience())
                .technicalSkills(techSkills)
                .interests(interests)
                .skillLevel(s.getSkillLevel())
                .careerGoal(s.getCareerGoal())
                .readinessScore(s.getReadinessScore())
                .build();
    }
}
