package com.careercompass.repository;

import com.careercompass.entity.DailyLearningTask;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DailyLearningTaskRepository extends JpaRepository<DailyLearningTask, Long> {
}
