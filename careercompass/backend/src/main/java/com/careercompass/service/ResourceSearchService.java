package com.careercompass.service;

import com.careercompass.dto.ResourceDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ResourceSearchService {

    private final GitHubResourceService gitHubResourceService;
    private final YouTubeResourceService youtubeResourceService;
    private final DocumentationSearchService documentationSearchService;

    public List<ResourceDTO> searchResources(String query, String type) {
        List<ResourceDTO> results = new ArrayList<>();
        if (query == null || query.trim().isEmpty()) {
            return results;
        }

        String q = query.trim();

        // 1. YouTube Videos
        results.addAll(youtubeResourceService.searchYouTubeVideos(q));

        // 2. Real GitHub Repositories
        results.addAll(gitHubResourceService.searchGitHubRepositories(q));

        // 3. Official Documentation
        results.addAll(documentationSearchService.searchOfficialDocumentation(q));

        return results;
    }
}
