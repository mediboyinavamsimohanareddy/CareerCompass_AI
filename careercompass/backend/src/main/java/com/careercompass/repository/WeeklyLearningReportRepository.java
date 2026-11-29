package com.careercompass.repository;

import com.careercompass.entity.WeeklyLearningReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface WeeklyLearningReportRepository extends JpaRepository<WeeklyLearningReport, Long> {
    Optional<WeeklyLearningReport> findFirstByStudentIdAndCareerIdOrderByCreatedAtDesc(Long studentId, String careerId);
}
