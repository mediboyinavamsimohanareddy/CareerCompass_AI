package com.careercompass.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class GeminiService {

    private static final Logger log = LoggerFactory.getLogger(GeminiService.class);

    @Value("${gemini.api.key:demo_key}")
    private String apiKey;

    @Value("${gemini.api.url:https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public boolean isApiKeyConfigured() {
        return apiKey != null && !apiKey.trim().isEmpty() && !"demo_key".equalsIgnoreCase(apiKey.trim()) && !apiKey.contains("YOUR_API_KEY");
    }

    public Map<String, Object> checkGeminiHealth() {
        Map<String, Object> health = new HashMap<>();
        boolean configured = isApiKeyConfigured();
        health.put("isApiKeyConfigured", configured);
        health.put("model", "gemini-3.5-flash");

        if (!configured) {
            health.put("status", "DISCONNECTED");
            health.put("message", "GEMINI_API_KEY environment variable is not set. Set GEMINI_API_KEY in backend environment to enable live Google Gemini AI responses.");
        } else {
            health.put("status", "CONNECTED");
            health.put("message", "Google Gemini API key is configured and ready.");
        }
        return health;
    }

    public String generateContent(String prompt) {
        if (!isApiKeyConfigured()) {
            log.warn("Gemini API key is not configured. (Current key: '{}'). Set GEMINI_API_KEY in environment variables.", apiKey);
            throw new IllegalStateException("Gemini API Key is not configured. Please set GEMINI_API_KEY in environment variables.");
        }

        List<String> modelEndpoints = Arrays.asList(
                apiUrl,
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent",
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent"
        );

        String lastErrorMessage = null;

        for (String endpoint : modelEndpoints) {
            try {
                String fullUrl = endpoint + "?key=" + apiKey.trim();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);

                Map<String, Object> textPart = new HashMap<>();
                textPart.put("text", prompt);

                Map<String, Object> contentMap = new HashMap<>();
                contentMap.put("parts", Collections.singletonList(textPart));

                Map<String, Object> requestBody = new HashMap<>();
                requestBody.put("contents", Collections.singletonList(contentMap));

                HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
                ResponseEntity<Map> response = restTemplate.postForEntity(fullUrl, entity, Map.class);

                if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                    Map body = response.getBody();
                    List candidates = (List) body.get("candidates");
                    if (candidates != null && !candidates.isEmpty()) {
                        Map firstCandidate = (Map) candidates.get(0);
                        Map content = (Map) firstCandidate.get("content");
                        if (content != null) {
                            List parts = (List) content.get("parts");
                            if (parts != null && !parts.isEmpty()) {
                                Map firstPart = (Map) parts.get(0);
                                String generatedText = (String) firstPart.get("text");
                                if (generatedText != null && !generatedText.trim().isEmpty()) {
                                    log.info("Successfully received Google Gemini response from endpoint: {}", endpoint);
                                    return generatedText;
                                }
                            }
                        }
                    }
                }
            } catch (HttpStatusCodeException ex) {
                lastErrorMessage = "HTTP " + ex.getStatusCode() + ": " + ex.getResponseBodyAsString();
                log.warn("Gemini API call failed on endpoint {}: {}", endpoint, lastErrorMessage);
            } catch (Exception ex) {
                lastErrorMessage = ex.getMessage();
                log.warn("Gemini API call error on endpoint {}: {}", endpoint, lastErrorMessage);
            }
        }

        throw new RuntimeException("Google Gemini API error: " + (lastErrorMessage != null ? lastErrorMessage : "Unable to retrieve response from Gemini models."));
    }
}
