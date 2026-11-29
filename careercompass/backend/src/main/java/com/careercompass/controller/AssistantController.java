package com.careercompass.controller;

import com.careercompass.dto.AssistantChatRequestDTO;
import com.careercompass.dto.AssistantChatResponseDTO;
import com.careercompass.service.AssistantService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/assistant")
@RequiredArgsConstructor
public class AssistantController {

    private final AssistantService assistantService;

    @PostMapping("/chat")
    public ResponseEntity<AssistantChatResponseDTO> chat(@RequestBody AssistantChatRequestDTO request) {
        return ResponseEntity.ok(assistantService.processChat(request));
    }
}
