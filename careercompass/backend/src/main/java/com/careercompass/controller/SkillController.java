package com.careercompass.controller;

import com.careercompass.dto.SkillAnalysisRequestDTO;
import com.careercompass.dto.SkillAnalysisResponseDTO;
import com.careercompass.service.SkillGapAnalysisService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/skills")
@RequiredArgsConstructor
public class SkillController {

    private final SkillGapAnalysisService skillGapAnalysisService;

    @PostMapping("/analyze")
    public ResponseEntity<SkillAnalysisResponseDTO> analyzeSkills(@RequestBody SkillAnalysisRequestDTO request) {
        return ResponseEntity.ok(skillGapAnalysisService.analyzeSkills(request));
    }
}
