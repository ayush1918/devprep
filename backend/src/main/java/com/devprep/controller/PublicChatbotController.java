package com.devprep.controller;

import com.devprep.common.ApiResponse;
import com.devprep.dto.chatbot.ChatbotQueryRequest;
import com.devprep.dto.chatbot.ChatbotReplyDto;
import com.devprep.service.ChatbotService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Public endpoints for the floating rule-based DevPrep study assistant.
 */
@RestController
@RequestMapping("/api/public/chatbot")
public class PublicChatbotController {

    private final ChatbotService chatbotService;

    public PublicChatbotController(ChatbotService chatbotService) {
        this.chatbotService = chatbotService;
    }

    @PostMapping("/ask")
    public ResponseEntity<ApiResponse<ChatbotReplyDto>> ask(@Valid @RequestBody ChatbotQueryRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(chatbotService.ask(request.message())));
    }

    @GetMapping("/suggestions")
    public ResponseEntity<ApiResponse<List<String>>> suggestions() {
        return ResponseEntity.ok(ApiResponse.ok(chatbotService.getStarterSuggestions()));
    }
}
