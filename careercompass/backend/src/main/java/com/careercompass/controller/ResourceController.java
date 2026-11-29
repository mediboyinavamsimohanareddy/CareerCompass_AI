package com.careercompass.controller;

import com.careercompass.dto.ResourceDTO;
import com.careercompass.entity.SavedResource;
import com.careercompass.repository.SavedResourceRepository;
import com.careercompass.service.ResourceSearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resources")
@RequiredArgsConstructor
public class ResourceController {

    private final ResourceSearchService resourceSearchService;
    private final SavedResourceRepository savedResourceRepository;

    @GetMapping("/search")
    public ResponseEntity<List<ResourceDTO>> searchResources(
            @RequestParam(required = false, defaultValue = "") String query,
            @RequestParam(required = false, defaultValue = "all") String type) {
        return ResponseEntity.ok(resourceSearchService.searchResources(query, type));
    }

    @PostMapping("/save")
    public ResponseEntity<SavedResource> saveResource(@RequestBody SavedResource resource) {
        if (resource.getStudentId() == null) resource.setStudentId(1L);
        return ResponseEntity.ok(savedResourceRepository.save(resource));
    }

    @GetMapping("/saved/{studentId}")
    public ResponseEntity<List<SavedResource>> getSavedResources(@PathVariable Long studentId) {
        return ResponseEntity.ok(savedResourceRepository.findByStudentId(studentId));
    }

    @DeleteMapping("/saved/{resourceId}")
    public ResponseEntity<Void> deleteSavedResource(@PathVariable Long resourceId) {
        savedResourceRepository.deleteById(resourceId);
        return ResponseEntity.ok().build();
    }
}
