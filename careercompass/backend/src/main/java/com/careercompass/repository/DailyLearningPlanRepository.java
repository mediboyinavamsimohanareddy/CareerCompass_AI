package com.careercompass.repository;

import com.careercompass.entity.DailyLearningPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DailyLearningPlanRepository extends JpaRepository<DailyLearningPlan, Long> {
    Optional<DailyLearningPlan> findFirstByStudentIdAndCareerIdOrderByCreatedAtDesc(Long studentId, String careerId);
}
