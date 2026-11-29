package com.careercompass.repository;

import com.careercompass.entity.RoadmapTask;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RoadmapTaskRepository extends JpaRepository<RoadmapTask, Long> {
}
