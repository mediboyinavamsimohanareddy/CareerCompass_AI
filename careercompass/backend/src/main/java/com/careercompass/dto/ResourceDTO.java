package com.careercompass.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ResourceDTO {
    private Long id;
    private String title;
    private String type; // YOUTUBE, GITHUB, WEBSITE
    private String publisher;
    private String url;
    private String description;
    private String difficultyLevel;
    private String whyItSuits;
    private Boolean isVerified;
}
