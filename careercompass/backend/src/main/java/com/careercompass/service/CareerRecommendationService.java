package com.careercompass.service;

import com.careercompass.dto.CareerRecommendRequestDTO;
import com.careercompass.dto.CareerRecommendResponseDTO;
import com.careercompass.entity.CareerRecommendation;
import com.careercompass.repository.CareerRecommendationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CareerRecommendationService {

    private final CareerRecommendationRepository recommendationRepository;
    private final CareerDataService careerDataService;
    private final GeminiService geminiService;

    @Transactional
    public List<CareerRecommendResponseDTO> getRecommendations(CareerRecommendRequestDTO request) {
        Long studentId = request.getStudentId() != null ? request.getStudentId() : 1L;
        boolean isDemo = !geminiService.isApiKeyConfigured();

        List<CareerRecommendResponseDTO> recommendations = new ArrayList<>();
        List<Map<String, Object>> catalogue = careerDataService.getAllCareersCatalogue();

        long idCounter = 1L;
        for (Map<String, Object> c : catalogue) {
            String cid = (String) c.get("careerId");
            String title = (String) c.get("title");
            String desc = (String) c.get("description");
            Integer matchPct = (Integer) c.get("matchPercentage");
            List<String> reqSkills = (List<String>) c.get("requiredSkills");
            List<String> jobRoles = (List<String>) c.get("jobRoles");
            List<String> technologies = (List<String>) c.get("technologies");

            recommendations.add(CareerRecommendResponseDTO.builder()
                    .id(idCounter)
                    .careerId(cid)
                    .careerTitle(title)
                    .title(title)
                    .careerName(title)
                    .description(desc)
                    .matchPercentage(matchPct)
                    .jobRoles(jobRoles)
                    .technologies(technologies)
                    .techStack(technologies)
                    .requiredSkills(reqSkills)
                    .existingSkills(Arrays.asList("Python/Java", "Git", "SQL"))
                    .skillsToDevelop(reqSkills.subList(Math.min(2, reqSkills.size()), reqSkills.size()))
                    .whyItMatches("Your profile interests and background line up well with " + title + ".")
                    .suggestedNextAction("Explore the 12-week roadmap and skill gap analysis for " + title + ".")
                    .isSelected(idCounter == 1L)
                    .demoMode(isDemo)
                    .build());
            idCounter++;
        }

        // Save recommendations to database for persistence
        recommendationRepository.deleteByStudentId(studentId);
        for (CareerRecommendResponseDTO dto : recommendations) {
            CareerRecommendation entity = CareerRecommendation.builder()
                    .studentId(studentId)
                    .careerTitle(dto.getCareerTitle())
                    .description(dto.getDescription())
                    .matchPercentage(dto.getMatchPercentage())
                    .requiredSkills(String.join(",", dto.getRequiredSkills()))
                    .existingSkills(String.join(",", dto.getExistingSkills()))
                    .skillsToDevelop(String.join(",", dto.getSkillsToDevelop()))
                    .whyItMatches(dto.getWhyItMatches())
                    .suggestedNextAction(dto.getSuggestedNextAction())
                    .isSelected(dto.getIsSelected())
                    .build();
            recommendationRepository.save(entity);
        }

        return recommendations;
    }
}
