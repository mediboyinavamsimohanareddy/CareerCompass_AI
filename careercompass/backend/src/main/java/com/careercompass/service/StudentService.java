package com.careercompass.service;

import com.careercompass.dto.StudentProfileDTO;
import com.careercompass.entity.Student;
import com.careercompass.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepository studentRepository;

    @Transactional
    public StudentProfileDTO saveOrUpdateProfile(StudentProfileDTO dto) {
        Student student;
        if (dto.getId() != null) {
            student = studentRepository.findById(dto.getId())
                    .orElseGet(Student::new);
        } else if (dto.getEmail() != null) {
            student = studentRepository.findByEmail(dto.getEmail())
                    .orElseGet(Student::new);
        } else {
            student = new Student();
        }

        student.setUserType(dto.getUserType() != null ? dto.getUserType() : "STUDENT");
        student.setCompany(dto.getCompany());
        student.setDesignation(dto.getDesignation());
        student.setYearsOfExperience(dto.getYearsOfExperience());

        student.setName(dto.getName() != null ? dto.getName() : "Aarav Reddy");
        student.setEmail(dto.getEmail() != null ? dto.getEmail() : "aarav.reddy@college.edu");
        student.setCollege(dto.getCollege() != null ? dto.getCollege() : "VNR Vignana Jyothi Institute of Technology");
        student.setDegree(dto.getDegree() != null ? dto.getDegree() : "B.Tech");
        student.setBranch(dto.getBranch() != null ? dto.getBranch() : "Information Technology");
        student.setCurrentYear(dto.getCurrentYear() != null ? dto.getCurrentYear() : "3rd Year");
        student.setGraduationYear(dto.getGraduationYear() != null ? dto.getGraduationYear() : 2026);

        if (dto.getTechnicalSkills() != null) {
            student.setTechnicalSkills(String.join(",", dto.getTechnicalSkills()));
        } else if (student.getTechnicalSkills() == null) {
            student.setTechnicalSkills("Java,HTML,CSS,JavaScript,MySQL,Git");
        }

        if (dto.getInterests() != null) {
            student.setInterests(String.join(",", dto.getInterests()));
        } else if (student.getInterests() == null) {
            student.setInterests("Software Development,Web Applications,Artificial Intelligence");
        }

        student.setSkillLevel(dto.getSkillLevel() != null ? dto.getSkillLevel() : "Intermediate");
        student.setPreferredCareerDomain(dto.getPreferredCareerDomain() != null ? dto.getPreferredCareerDomain() : "Full Stack Web Development");
        student.setCareerGoal(dto.getCareerGoal() != null ? dto.getCareerGoal() : "Full Stack Java Developer at a high-growth tech firm");
        
        if (dto.getReadinessScore() != null) {
            student.setReadinessScore(dto.getReadinessScore());
        }

        Student saved = studentRepository.save(student);
        return mapToDTO(saved);
    }

    public StudentProfileDTO getProfile(Long id) {
        return studentRepository.findById(id)
                .map(this::mapToDTO)
                .orElseGet(() -> getDemoStudent(id));
    }

    public StudentProfileDTO getDemoStudent(Long id) {
        return StudentProfileDTO.builder()
                .id(id != null ? id : 1L)
                .name("Aarav Reddy")
                .email("aarav.reddy@college.edu")
                .college("VNR Vignana Jyothi Institute of Technology")
                .degree("B.Tech")
                .branch("Information Technology")
                .currentYear("3rd Year")
                .graduationYear(2026)
                .technicalSkills(Arrays.asList("Java", "HTML", "CSS", "JavaScript", "MySQL", "Git"))
                .interests(Arrays.asList("Software Development", "Web Applications", "Artificial Intelligence"))
                .skillLevel("Intermediate")
                .preferredCareerDomain("Full Stack Development")
                .careerGoal("Full Stack Java Developer")
                .readinessScore(72)
                .build();
    }

    private StudentProfileDTO mapToDTO(Student s) {
        List<String> techSkills = s.getTechnicalSkills() != null && !s.getTechnicalSkills().trim().isEmpty()
                ? Arrays.stream(s.getTechnicalSkills().split(",")).map(String::trim).collect(Collectors.toList())
                : Collections.emptyList();

        List<String> interests = s.getInterests() != null && !s.getInterests().trim().isEmpty()
                ? Arrays.stream(s.getInterests().split(",")).map(String::trim).collect(Collectors.toList())
                : Collections.emptyList();

        return StudentProfileDTO.builder()
                .id(s.getId())
                .name(s.getName())
                .email(s.getEmail())
                .userType(s.getUserType())
                .college(s.getCollege())
                .degree(s.getDegree())
                .branch(s.getBranch())
                .currentYear(s.getCurrentYear())
                .graduationYear(s.getGraduationYear())
                .company(s.getCompany())
                .designation(s.getDesignation())
                .yearsOfExperience(s.getYearsOfExperience())
                .technicalSkills(techSkills)
                .interests(interests)
                .skillLevel(s.getSkillLevel())
                .preferredCareerDomain(s.getPreferredCareerDomain())
                .careerGoal(s.getCareerGoal())
                .readinessScore(s.getReadinessScore())
                .build();
    }
}
