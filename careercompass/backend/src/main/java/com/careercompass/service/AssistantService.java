package com.careercompass.service;

import com.careercompass.dto.AssistantChatRequestDTO;
import com.careercompass.dto.AssistantChatResponseDTO;
import com.careercompass.dto.ResourceDTO;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AssistantService {

    private static final Logger log = LoggerFactory.getLogger(AssistantService.class);

    private final GeminiService geminiService;
    private final ResourceSearchService resourceSearchService;

    public AssistantChatResponseDTO processChat(AssistantChatRequestDTO request) {
        String message = request.getMessage() != null ? request.getMessage().trim() : "";
        boolean isDemo = !geminiService.isApiKeyConfigured();

        String systemPrompt = "SYSTEM INSTRUCTION: You are a general-purpose intelligent AI assistant powered by Google Gemini.\n\n" +
                "Answer the exact latest question asked by the user.\n\n" +
                "You are NOT restricted to career guidance or Full Stack Development.\n\n" +
                "Do not recommend learning resources unless the user asks for resources or they are genuinely relevant to the question.\n\n" +
                "Do not append unrelated Full Stack Developer recommendations to answers.\n\n" +
                "Do not force career recommendations into general knowledge questions.\n\n" +
                "Understand the topic before answering.\n\n" +
                "For educational questions, explain the concept clearly with definitions, examples, important points and practical applications.\n\n" +
                "For programming questions, provide relevant code when requested.\n\n" +
                "For career questions, provide relevant career information.\n\n" +
                "Use conversation history only to understand relevant follow-up questions. Never let unrelated previous messages override the latest question.\n\n" +
                "Generate the answer using Gemini. Never substitute a static or hardcoded answer.\n\n" +
                "User Question: " + message;

        log.info("Processing user query with Gemini API: '{}'", message);

        String answer;
        try {
            answer = geminiService.generateContent(systemPrompt);
        } catch (Exception ex) {
            log.error("Gemini API call failed for query '{}': {}", message, ex.getMessage());
            answer = "⚠️ **Google Gemini API Error**: " + ex.getMessage() + "\n\nPlease check that your `GEMINI_API_KEY` is valid and configured in the backend environment.";
        }

        // Attach resources ONLY if user explicitly asked for resources, tutorials, or courses
        List<ResourceDTO> resources = new ArrayList<>();
        String msgLower = message.toLowerCase();
        if (msgLower.contains("resource") || msgLower.contains("tutorial") || msgLower.contains("course") || msgLower.contains("playlist") || msgLower.contains("github")) {
            resources = resourceSearchService.searchResources(message, "all");
        }

        return AssistantChatResponseDTO.builder()
                .answer(answer)
                .detectedIntent("GOOGLE_GEMINI_AI")
                .followUpQuestion(null)
                .resources(resources)
                .learningSteps(null)
                .practicalTask(null)
                .suggestedNextStep("Ask any follow-up question.")
                .demoMode(isDemo)
                .build();
    }
}
