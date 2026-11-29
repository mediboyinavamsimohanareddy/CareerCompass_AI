package com.careercompass;

import com.careercompass.service.GeminiService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class GeminiServiceTest {

    @Autowired
    private GeminiService geminiService;

    @Test
    public void testIsApiKeyConfigured() {
        assertTrue(geminiService.isApiKeyConfigured(), "Gemini API key should be configured in application.properties");
    }

    @Test
    public void testLiveGeminiContentGeneration() {
        String prompt = "What is the capital of Japan? Answer in one word.";
        String response = geminiService.generateContent(prompt);

        assertNotNull(response, "Gemini API response should not be null");
        assertFalse(response.trim().isEmpty(), "Gemini API response should not be empty");
        assertTrue(response.contains("Tokyo") || response.contains("tokyo"), "Response should accurately identify Tokyo as the capital of Japan. Received: " + response);
    }
}
