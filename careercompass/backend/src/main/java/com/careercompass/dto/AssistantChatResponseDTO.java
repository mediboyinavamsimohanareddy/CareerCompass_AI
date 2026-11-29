package com.careercompass.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AssistantChatResponseDTO {
    private String answer;
    private String detectedIntent;
    private String followUpQuestion;
    private List<ResourceDTO> resources;
    private List<String> learningSteps;
    private String practicalTask;
    private String suggestedNextStep;
    private Boolean demoMode;
}
