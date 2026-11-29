package com.careercompass.repository;

import com.careercompass.entity.SavedResource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SavedResourceRepository extends JpaRepository<SavedResource, Long> {
    List<SavedResource> findByStudentId(Long studentId);
}
