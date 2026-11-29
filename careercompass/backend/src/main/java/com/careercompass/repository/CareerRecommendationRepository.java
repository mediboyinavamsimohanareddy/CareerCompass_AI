package com.careercompass.repository;

import com.careercompass.entity.CareerRecommendation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CareerRecommendationRepository extends JpaRepository<CareerRecommendation, Long> {
    List<CareerRecommendation> findByStudentIdOrderByMatchPercentageDesc(Long studentId);
    void deleteByStudentId(Long studentId);
}
