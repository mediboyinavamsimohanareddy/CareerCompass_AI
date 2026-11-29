package com.careercompass.repository;

import com.careercompass.entity.SkillGapAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SkillGapAnalysisRepository extends JpaRepository<SkillGapAnalysis, Long> {
    Optional<SkillGapAnalysis> findFirstByStudentIdOrderByCreatedAtDesc(Long studentId);
}
