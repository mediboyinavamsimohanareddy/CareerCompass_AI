package com.careercompass.repository;

import com.careercompass.entity.LearningRoadmap;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LearningRoadmapRepository extends JpaRepository<LearningRoadmap, Long> {
    Optional<LearningRoadmap> findFirstByStudentIdOrderByCreatedAtDesc(Long studentId);
    Optional<LearningRoadmap> findFirstByStudentIdAndTargetCareerOrderByCreatedAtDesc(Long studentId, String targetCareer);
}
