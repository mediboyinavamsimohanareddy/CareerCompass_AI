package com.careercompass.controller;

import com.careercompass.dto.StudentProfileDTO;
import com.careercompass.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class StudentController {

    private final StudentService studentService;

    @PostMapping
    public ResponseEntity<StudentProfileDTO> createProfile(@RequestBody StudentProfileDTO dto) {
        return ResponseEntity.ok(studentService.saveOrUpdateProfile(dto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<StudentProfileDTO> getProfile(@PathVariable Long id) {
        return ResponseEntity.ok(studentService.getProfile(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<StudentProfileDTO> updateProfile(@PathVariable Long id, @RequestBody StudentProfileDTO dto) {
        dto.setId(id);
        return ResponseEntity.ok(studentService.saveOrUpdateProfile(dto));
    }
}
