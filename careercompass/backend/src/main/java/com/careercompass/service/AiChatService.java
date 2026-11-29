package com.careercompass.service;

import com.careercompass.dto.AssistantChatResponseDTO;
import com.careercompass.dto.ResourceDTO;
import com.careercompass.entity.ChatConversation;
import com.careercompass.entity.ChatMessage;
import com.careercompass.repository.ChatConversationRepository;
import com.careercompass.repository.ChatMessageRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
public class AiChatService {

    private static final Logger log = LoggerFactory.getLogger(AiChatService.class);

    private final ChatConversationRepository conversationRepository;
    private final ChatMessageRepository messageRepository;
    private final GeminiService geminiService;
    private final ResourceSearchService resourceSearchService;
    private final CareerDataService careerDataService;

    @Transactional
    public List<Map<String, Object>> getStudentConversations(Long studentId) {
        if (studentId == null) studentId = 1L;
        List<ChatConversation> list = conversationRepository.findByStudentIdOrderByUpdatedAtDesc(studentId);

        List<Map<String, Object>> result = new ArrayList<>();
        for (ChatConversation c : list) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", c.getId());
            map.put("title", c.getTitle());
            map.put("careerId", c.getCareerId());
            map.put("updatedAt", c.getUpdatedAt() != null ? c.getUpdatedAt().toString() : LocalDateTime.now().toString());
            result.add(map);
        }
        return result;
    }

    @Transactional
    public List<Map<String, Object>> getConversationMessages(Long conversationId) {
        List<ChatMessage> list = messageRepository.findByChatConversationIdOrderByCreatedAtAsc(conversationId);
        List<Map<String, Object>> result = new ArrayList<>();
        for (ChatMessage m : list) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", m.getId());
            map.put("sender", m.getSender());
            map.put("text", m.getText());
            map.put("createdAt", m.getCreatedAt() != null ? m.getCreatedAt().toString() : LocalDateTime.now().toString());
            result.add(map);
        }
        return result;
    }

    @Transactional
    public ChatConversation createConversation(Long studentId, String careerId, String initialTitle) {
        if (studentId == null) studentId = 1L;
        if (careerId == null || !careerDataService.isValidCareerId(careerId)) {
            careerId = "general";
        }

        ChatConversation conversation = ChatConversation.builder()
                .studentId(studentId)
                .careerId(careerId)
                .title(initialTitle != null && !initialTitle.trim().isEmpty() ? initialTitle.trim() : "New Chat")
                .build();

        return conversationRepository.save(conversation);
    }

    @Transactional
    public void renameConversation(Long conversationId, String newTitle) {
        ChatConversation c = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new IllegalArgumentException("Conversation not found: " + conversationId));
        c.setTitle(newTitle);
        conversationRepository.save(c);
    }

    @Transactional
    public void deleteConversation(Long conversationId) {
        conversationRepository.deleteById(conversationId);
    }

    @Transactional
    public AssistantChatResponseDTO processUserMessage(Long studentId, Long conversationId, String messageText, String careerId) {
        Long finalStudentId = (studentId != null) ? studentId : 1L;
        String finalCareerId = (careerId != null && careerDataService.isValidCareerId(careerId)) ? careerId : "general";

        ChatConversation conversation;
        if (conversationId != null) {
            conversation = conversationRepository.findById(conversationId)
                    .orElseGet(() -> createConversation(finalStudentId, finalCareerId, messageText));
        } else {
            conversation = createConversation(finalStudentId, finalCareerId, messageText);
        }

        // Save User Message
        ChatMessage userMsg = ChatMessage.builder()
                .sender("user")
                .text(messageText)
                .chatConversation(conversation)
                .build();
        messageRepository.save(userMsg);

        // Auto rename conversation title if default
        if ("New Chat".equalsIgnoreCase(conversation.getTitle()) || conversation.getMessages() == null || conversation.getMessages().isEmpty()) {
            String snippet = messageText.length() > 30 ? messageText.substring(0, 30) + "..." : messageText;
            conversation.setTitle(snippet);
        }

        // Build General-Purpose System Prompt + Conversation History
        List<ChatMessage> history = messageRepository.findByChatConversationIdOrderByCreatedAtAsc(conversation.getId());
        StringBuilder promptBuilder = new StringBuilder();

        promptBuilder.append("SYSTEM INSTRUCTION: You are a general-purpose intelligent AI assistant powered by Google Gemini.\n");
        promptBuilder.append("Answer the exact latest question asked by the user.\n");
        promptBuilder.append("You are NOT restricted to career guidance or Full Stack Development.\n");
        promptBuilder.append("Do not recommend learning resources unless the user asks for resources or they are genuinely relevant to the question.\n");
        promptBuilder.append("Do not append unrelated Full Stack Developer recommendations to answers.\n");
        promptBuilder.append("Do not force career recommendations into general knowledge questions.\n");
        promptBuilder.append("Understand the topic before answering.\n");
        promptBuilder.append("For educational questions, explain the concept clearly with definitions, examples, important points and practical applications.\n");
        promptBuilder.append("For programming questions, provide relevant code when requested.\n");
        promptBuilder.append("For career questions, provide relevant career information.\n");
        promptBuilder.append("Use conversation history only to understand relevant follow-up questions. Never let unrelated previous messages override the latest question.\n");
        promptBuilder.append("Generate the answer using Gemini. Never substitute a static or hardcoded answer.\n\n");

        promptBuilder.append("Conversation History:\n");
        for (ChatMessage m : history) {
            promptBuilder.append(m.getSender().toUpperCase()).append(": ").append(m.getText()).append("\n");
        }
        promptBuilder.append("AI:");

        // Logging safely without secret keys
        log.info("[AI CHAT REQUEST] Conversation ID: {}, User Query: '{}', Model: gemini-3.5-flash", conversation.getId(), messageText);

        String aiAnswer;
        boolean isDemoMode = false;

        try {
            aiAnswer = geminiService.generateContent(promptBuilder.toString());
            log.info("[AI CHAT RESPONSE SUCCESS] Conversation ID: {}, Status: SUCCESS", conversation.getId());
        } catch (Exception ex) {
            log.error("[AI CHAT RESPONSE ERROR] Conversation ID: {}, Status: FAILED - {}", conversation.getId(), ex.getMessage());
            isDemoMode = true;
            aiAnswer = "⚠️ **Google Gemini API Error**: " + ex.getMessage() + "\n\nPlease check backend logs and verify that your `GEMINI_API_KEY` is valid.";
        }

        // Save AI Message
        ChatMessage aiMsg = ChatMessage.builder()
                .sender("ai")
                .text(aiAnswer)
                .chatConversation(conversation)
                .build();
        messageRepository.save(aiMsg);

        conversation.setUpdatedAt(LocalDateTime.now());
        conversationRepository.save(conversation);

        // Attach topic-specific resources for learning and technical queries
        List<ResourceDTO> resources = new ArrayList<>();
        String msgLower = messageText.toLowerCase();
        if (msgLower.contains("learn") || msgLower.contains("course") || msgLower.contains("tutorial") || 
            msgLower.contains("playlist") || msgLower.contains("github") || msgLower.contains("oops") || 
            msgLower.contains("data analyst") || msgLower.contains("spring") || msgLower.contains("python") || 
            msgLower.contains("java") || msgLower.contains("react") || msgLower.contains("ml") || msgLower.contains("docker")) {
            resources = resourceSearchService.searchResources(messageText, "all");
        }

        return AssistantChatResponseDTO.builder()
                .answer(aiAnswer)
                .detectedIntent("GOOGLE_GEMINI_AI")
                .followUpQuestion(null)
                .resources(resources)
                .practicalTask(null)
                .suggestedNextStep("Ask any follow-up question.")
                .demoMode(isDemoMode)
                .build();
    }
}
