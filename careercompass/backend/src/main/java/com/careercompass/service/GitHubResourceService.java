package com.careercompass.service;

import com.careercompass.dto.ResourceDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class GitHubResourceService {

    private static final Logger log = LoggerFactory.getLogger(GitHubResourceService.class);
    private final RestTemplate restTemplate = new RestTemplate();

    public List<ResourceDTO> searchGitHubRepositories(String topic) {
        List<ResourceDTO> results = new ArrayList<>();
        if (topic == null || topic.trim().isEmpty()) {
            return results;
        }

        try {
            String encodedQuery = URLEncoder.encode(topic, StandardCharsets.UTF_8);
            String url = "https://api.github.com/search/repositories?q=" + encodedQuery + "&sort=stars&order=desc&per_page=4";

            HttpHeaders headers = new HttpHeaders();
            headers.set("User-Agent", "CareerCompass-AI-App");
            headers.set("Accept", "application/vnd.github.v3+json");

            HttpEntity<Void> entity = new HttpEntity<>(headers);
            ResponseEntity<Map> response = restTemplate.exchange(url, HttpMethod.GET, entity, Map.class);

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                List items = (List) response.getBody().get("items");
                if (items != null) {
                    for (Object obj : items) {
                        Map item = (Map) obj;
                        String name = (String) item.get("full_name");
                        String description = (String) item.get("description");
                        String htmlUrl = (String) item.get("html_url");
                        String language = (String) item.get("language");
                        Integer stars = (Integer) item.get("stargazers_count");

                        Map ownerMap = (Map) item.get("owner");
                        String ownerName = ownerMap != null ? (String) ownerMap.get("login") : "GitHub";

                        results.add(ResourceDTO.builder()
                                .title(name != null ? name : "GitHub Repository")
                                .type("GITHUB")
                                .publisher(ownerName != null ? ownerName : "GitHub Owner")
                                .url(htmlUrl)
                                .description(description != null ? description : "Real open-source GitHub project for " + topic)
                                .difficultyLevel("⭐ " + (stars != null ? stars : 100) + " stars | " + (language != null ? language : "Code"))
                                .whyItSuits("Top-starred open-source GitHub repository matching " + topic)
                                .isVerified(true)
                                .build());
                    }
                }
            }
        } catch (Exception ex) {
            log.warn("GitHub API search failed for topic '{}': {}", topic, ex.getMessage());
        }

        return results;
    }
}
