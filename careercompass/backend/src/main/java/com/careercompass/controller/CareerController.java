package com.careercompass.controller;

import com.careercompass.dto.CareerRecommendRequestDTO;
import com.careercompass.dto.CareerRecommendResponseDTO;
import com.careercompass.service.CareerDataService;
import com.careercompass.service.CareerRecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class CareerController {

    private final CareerRecommendationService careerRecommendationService;
    private final CareerDataService careerDataService;

    @GetMapping("/careers")
    public ResponseEntity<List<Map<String, Object>>> getAllCareers() {
        return ResponseEntity.ok(careerDataService.getAllCareersCatalogue());
    }

    @GetMapping("/careers/{careerId}")
    public ResponseEntity<Map<String, Object>> getCareerById(@PathVariable String careerId) {
        return ResponseEntity.ok(careerDataService.getCareerDetails(careerId));
    }

    @PostMapping("/career/recommend")
    public ResponseEntity<List<CareerRecommendResponseDTO>> recommendCareers(@RequestBody CareerRecommendRequestDTO request) {
        return ResponseEntity.ok(careerRecommendationService.getRecommendations(request));
    }
}
