package com.devprep.dto.chatbot;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;

import java.util.List;

/**
 * Admin payload for creating or updating a chatbot intent rule.
 */
public record AdminChatbotRuleRequest(
        @NotBlank(message = "Intent name is required")
        @Size(max = 80)
        String intentName,

        @NotEmpty(message = "At least one keyword is required")
        List<@NotBlank String> keywords,

        @NotBlank(message = "Response template is required")
        String responseTemplate,

        @Size(max = 160)
        String suggestedRoute,

        @Size(max = 120)
        String suggestedLabel,

        @Min(value = 1, message = "Priority must be at least 1")
        Integer priority,

        Boolean active
) {
}
