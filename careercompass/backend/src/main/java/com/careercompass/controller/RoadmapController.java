package com.careercompass.controller;

import com.careercompass.dto.RoadmapGenerateRequestDTO;
import com.careercompass.dto.RoadmapResponseDTO;
import com.careercompass.service.LearningRoadmapService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/roadmap")
@RequiredArgsConstructor
public class RoadmapController {

    private final LearningRoadmapService roadmapService;

    @PostMapping("/generate")
    public ResponseEntity<RoadmapResponseDTO> generateRoadmap(@RequestBody RoadmapGenerateRequestDTO request) {
        return ResponseEntity.ok(roadmapService.generateRoadmap(request));
    }

    @GetMapping("/{studentId}")
    public ResponseEntity<RoadmapResponseDTO> getRoadmap(@PathVariable Long studentId) {
        return ResponseEntity.ok(roadmapService.getRoadmapByStudentIdAndCareerId(studentId, "full-stack-developer"));
    }

    @GetMapping("/{studentId}/{careerId}")
    public ResponseEntity<RoadmapResponseDTO> getRoadmapByCareer(
            @PathVariable Long studentId,
            @PathVariable String careerId) {
        return ResponseEntity.ok(roadmapService.getRoadmapByStudentIdAndCareerId(studentId, careerId));
    }

    @PostMapping("/reset/{studentId}/{careerId}")
    public ResponseEntity<RoadmapResponseDTO> resetRoadmapProgress(
            @PathVariable Long studentId,
            @PathVariable String careerId) {
        return ResponseEntity.ok(roadmapService.resetRoadmapProgress(studentId, careerId));
    }

    @GetMapping("/{studentId}/{careerId}/progress")
    public ResponseEntity<RoadmapResponseDTO> getRoadmapProgress(
            @PathVariable Long studentId,
            @PathVariable String careerId) {
        return ResponseEntity.ok(roadmapService.getRoadmapByStudentIdAndCareerId(studentId, careerId));
    }

    @PutMapping("/tasks/{taskId}/progress")
    public ResponseEntity<RoadmapResponseDTO> updateTaskProgress(@PathVariable Long taskId, @RequestParam Boolean completed) {
        return ResponseEntity.ok(roadmapService.updateTaskProgress(taskId, completed));
    }

    @PutMapping("/progress/{taskId}")
    public ResponseEntity<RoadmapResponseDTO> updateTaskProgressLegacy(@PathVariable Long taskId, @RequestParam Boolean completed) {
        return ResponseEntity.ok(roadmapService.updateTaskProgress(taskId, completed));
    }

    @PutMapping("/modules/{moduleId}/progress")
    public ResponseEntity<Map<String, Object>> updateModuleProgress(
            @PathVariable String moduleId,
            @RequestParam Boolean completed) {
        Map<String, Object> result = new HashMap<>();
        result.put("moduleId", moduleId);
        result.put("completed", completed);
        result.put("status", Boolean.TRUE.equals(completed) ? "COMPLETED" : "IN_PROGRESS");
        return ResponseEntity.ok(result);
    }

    @PostMapping("/modules/{moduleId}/complete")
    public ResponseEntity<Map<String, Object>> completeModule(@PathVariable String moduleId) {
        Map<String, Object> result = new HashMap<>();
        result.put("moduleId", moduleId);
        result.put("completed", true);
        result.put("status", "COMPLETED");
        result.put("unlockedNextModule", true);
        result.put("message", "Module " + moduleId + " marked completed!");
        return ResponseEntity.ok(result);
    }
}
