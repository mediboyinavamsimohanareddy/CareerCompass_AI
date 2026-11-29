package com.careercompass.controller;

import com.careercompass.entity.DailyLearningPlan;
import com.careercompass.entity.LearningStreak;
import com.careercompass.entity.WeeklyLearningReport;
import com.careercompass.service.DailyLearningService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/learning")
@RequiredArgsConstructor
public class DailyLearningController {

    private final DailyLearningService dailyLearningService;

    @GetMapping("/daily-plan/{studentId}/{careerId}")
    public ResponseEntity<DailyLearningPlan> getDailyPlan(
            @PathVariable Long studentId,
            @PathVariable String careerId,
            @RequestParam(required = false) String skillName) {
        return ResponseEntity.ok(dailyLearningService.generateOrGetDailyPlan(studentId, careerId, skillName));
    }

    @PostMapping("/daily-plan")
    public ResponseEntity<DailyLearningPlan> createDailyPlan(@RequestBody Map<String, Object> req) {
        Long studentId = req.get("studentId") != null ? Long.valueOf(req.get("studentId").toString()) : 1L;
        String careerId = req.get("careerId") != null ? req.get("careerId").toString() : "full-stack-developer";
        String skillName = req.get("skillName") != null ? req.get("skillName").toString() : null;

        return ResponseEntity.ok(dailyLearningService.generateOrGetDailyPlan(studentId, careerId, skillName));
    }

    @PutMapping("/tasks/{taskId}/complete")
    public ResponseEntity<Map<String, Object>> markTaskComplete(@PathVariable Long taskId) {
        return ResponseEntity.ok(dailyLearningService.markTaskComplete(taskId));
    }

    @GetMapping("/streak/{studentId}")
    public ResponseEntity<LearningStreak> getStreak(@PathVariable Long studentId) {
        return ResponseEntity.ok(dailyLearningService.getStreak(studentId));
    }

    @GetMapping("/weekly-report/{studentId}/{careerId}")
    public ResponseEntity<WeeklyLearningReport> getWeeklyReport(
            @PathVariable Long studentId,
            @PathVariable String careerId) {
        return ResponseEntity.ok(dailyLearningService.getWeeklyReport(studentId, careerId));
    }
}
