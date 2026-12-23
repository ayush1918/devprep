package com.devprep.dto.chatbot;

import java.util.List;

/**
 * View of a configured keyword-matching chatbot rule.
 */
public record ChatbotRuleDto(
        Long id,
        String intentName,
        List<String> keywords,
        String responseTemplate,
        String suggestedRoute,
        String suggestedLabel,
        Integer priority,
        boolean active
) {
}
