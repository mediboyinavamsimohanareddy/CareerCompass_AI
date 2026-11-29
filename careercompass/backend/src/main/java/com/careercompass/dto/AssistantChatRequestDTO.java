package com.careercompass.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AssistantChatRequestDTO {
    private Long studentId;
    private String message;
    private String conversationId;
    private String language; // e.g. English, Telugu
}
