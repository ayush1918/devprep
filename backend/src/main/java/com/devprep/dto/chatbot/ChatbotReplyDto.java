package com.devprep.dto.chatbot;

/**
 * Deterministic response returned by the DevPrep rule-based chatbot.
 */
public record ChatbotReplyDto(
        String intentName,
        String reply,
        String suggestedRoute,
        String suggestedLabel,
        boolean matched
) {
}
