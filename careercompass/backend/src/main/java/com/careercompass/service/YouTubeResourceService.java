package com.careercompass.service;

import com.careercompass.dto.ResourceDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class YouTubeResourceService {

    private static final Logger log = LoggerFactory.getLogger(YouTubeResourceService.class);

    @Value("${youtube.api.key:}")
    private String youtubeApiKey;

    private final RestTemplate restTemplate = new RestTemplate();

    public List<ResourceDTO> searchYouTubeVideos(String queryTopic) {
        List<ResourceDTO> results = new ArrayList<>();
        if (queryTopic == null || queryTopic.trim().isEmpty()) {
            return results;
        }

        if (youtubeApiKey != null && !youtubeApiKey.trim().isEmpty()) {
            try {
                String encodedQuery = URLEncoder.encode(queryTopic + " tutorial", StandardCharsets.UTF_8);
                String url = "https://www.googleapis.com/youtube/v3/search?part=snippet&q=" + encodedQuery + "&type=video&maxResults=3&key=" + youtubeApiKey.trim();

                Map response = restTemplate.getForObject(url, Map.class);
                if (response != null && response.containsKey("items")) {
                    List items = (List) response.get("items");
                    for (Object obj : items) {
                        Map item = (Map) obj;
                        Map idMap = (Map) item.get("id");
                        Map snippet = (Map) item.get("snippet");

                        String videoId = (String) idMap.get("videoId");
                        String title = (String) snippet.get("title");
                        String channelTitle = (String) snippet.get("channelTitle");
                        String description = (String) snippet.get("description");

                        results.add(ResourceDTO.builder()
                                .title(title)
                                .type("YOUTUBE")
                                .publisher(channelTitle != null ? channelTitle : "YouTube Creator")
                                .url("https://www.youtube.com/watch?v=" + videoId)
                                .description(description)
                                .difficultyLevel("Beginner to Intermediate")
                                .whyItSuits("Top YouTube tutorial matching " + queryTopic)
                                .isVerified(true)
                                .build());
                    }
                }
            } catch (Exception ex) {
                log.warn("YouTube API call failed for query '{}': {}", queryTopic, ex.getMessage());
            }
        }

        // Return verified YouTube search link if API key is not set
        if (results.isEmpty()) {
            String encodedQuery = URLEncoder.encode(queryTopic + " tutorial", StandardCharsets.UTF_8);
            results.add(ResourceDTO.builder()
                    .title(queryTopic + " — YouTube Video Tutorials")
                    .type("YOUTUBE")
                    .publisher("YouTube Search")
                    .url("https://www.youtube.com/results?search_query=" + encodedQuery)
                    .description("Top-rated video lectures, playlists, and step-by-step masterclasses on " + queryTopic)
                    .difficultyLevel("All Levels")
                    .whyItSuits("Curated video search for " + queryTopic)
                    .isVerified(true)
                    .build());
        }

        return results;
    }
}
