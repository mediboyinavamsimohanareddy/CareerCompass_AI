package com.careercompass.service;

import com.careercompass.dto.SkillAnalysisRequestDTO;
import com.careercompass.dto.SkillAnalysisResponseDTO;
import com.careercompass.entity.SkillGapAnalysis;
import com.careercompass.repository.SkillGapAnalysisRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SkillGapAnalysisService {

    private final SkillGapAnalysisRepository skillGapAnalysisRepository;
    private final CareerDataService careerDataService;

    @Transactional
    public SkillAnalysisResponseDTO analyzeSkills(SkillAnalysisRequestDTO request) {
        Long studentId = request.getStudentId() != null ? request.getStudentId() : 1L;
        String careerId = request.getCareerId();

        if (careerId == null || careerId.trim().isEmpty()) {
            if (request.getTargetCareer() != null) {
                careerId = request.getTargetCareer().toLowerCase().replace(" ", "-").replace("/", "-");
            } else {
                careerId = "full-stack-developer";
            }
        }

        if (!careerDataService.isValidCareerId(careerId)) {
            careerId = "full-stack-developer";
        }

        SkillAnalysisResponseDTO response = careerDataService.getCareerSkillGap(careerId, studentId);

        SkillGapAnalysis entity = SkillGapAnalysis.builder()
                .studentId(studentId)
                .targetCareer(response.getTargetCareer())
                .totalExistingSkills(response.getTotalExistingSkills())
                .totalRequiredSkills(response.getTotalRequiredSkills())
                .strongSkillsCount(response.getStrongSkillsCount())
                .improveSkillsCount(response.getImproveSkillsCount())
                .missingSkillsCount(response.getMissingSkillsCount())
                .gapBreakdownJson("Recorded Gap Analysis for " + careerId)
                .build();

        skillGapAnalysisRepository.save(entity);

        return response;
    }
}
