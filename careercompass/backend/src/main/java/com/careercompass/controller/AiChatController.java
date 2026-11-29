package com.careercompass.controller;

import com.careercompass.dto.AssistantChatResponseDTO;
import com.careercompass.entity.ChatConversation;
import com.careercompass.service.AiChatService;
import com.careercompass.service.GeminiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AiChatController {

    private final AiChatService aiChatService;
    private final GeminiService geminiService;

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> checkAiHealth() {
        return ResponseEntity.ok(geminiService.checkGeminiHealth());
    }

    @PostMapping("/chat")
    public ResponseEntity<AssistantChatResponseDTO> processChat(@RequestBody Map<String, Object> req) {
        Long studentId = req.get("studentId") != null ? Long.valueOf(req.get("studentId").toString()) : 1L;
        Long conversationId = req.get("conversationId") != null ? Long.valueOf(req.get("conversationId").toString()) : null;
        String messageText = req.get("message") != null ? req.get("message").toString() : "";
        String careerId = req.get("careerId") != null ? req.get("careerId").toString() : "general";

        return ResponseEntity.ok(aiChatService.processUserMessage(studentId, conversationId, messageText, careerId));
    }

    @GetMapping("/conversations/{studentId}")
    public ResponseEntity<List<Map<String, Object>>> getConversations(@PathVariable Long studentId) {
        return ResponseEntity.ok(aiChatService.getStudentConversations(studentId));
    }

    @GetMapping("/conversations/{conversationId}/messages")
    public ResponseEntity<List<Map<String, Object>>> getMessages(@PathVariable Long conversationId) {
        return ResponseEntity.ok(aiChatService.getConversationMessages(conversationId));
    }

    @PostMapping("/conversations")
    public ResponseEntity<ChatConversation> createConversation(@RequestBody Map<String, Object> req) {
        Long studentId = req.get("studentId") != null ? Long.valueOf(req.get("studentId").toString()) : 1L;
        String careerId = req.get("careerId") != null ? req.get("careerId").toString() : "general";
        String title = req.get("title") != null ? req.get("title").toString() : "New Chat";

        return ResponseEntity.ok(aiChatService.createConversation(studentId, careerId, title));
    }

    @PutMapping("/conversations/{conversationId}/rename")
    public ResponseEntity<Void> renameConversation(@PathVariable Long conversationId, @RequestBody Map<String, String> req) {
        aiChatService.renameConversation(conversationId, req.get("title"));
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/conversations/{conversationId}")
    public ResponseEntity<Void> deleteConversation(@PathVariable Long conversationId) {
        aiChatService.deleteConversation(conversationId);
        return ResponseEntity.ok().build();
    }
}
