package com.devprep.controller;

import com.devprep.common.ApiResponse;
import com.devprep.dto.chatbot.AdminChatbotRuleRequest;
import com.devprep.dto.chatbot.ChatbotRuleDto;
import com.devprep.service.ChatbotService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Role-protected admin endpoints for configuring rule-based chatbot intents and responses.
 */
@RestController
@RequestMapping("/api/admin/chatbot-rules")
@PreAuthorize("hasRole('ADMIN')")
public class AdminChatbotController {

    private final ChatbotService chatbotService;

    public AdminChatbotController(ChatbotService chatbotService) {
        this.chatbotService = chatbotService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ChatbotRuleDto>>> listRules() {
        return ResponseEntity.ok(ApiResponse.ok(chatbotService.listAllRules()));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ChatbotRuleDto>> createRule(@Valid @RequestBody AdminChatbotRuleRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Chatbot rule created", chatbotService.createRule(request)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ChatbotRuleDto>> updateRule(
            @PathVariable Long id,
            @Valid @RequestBody AdminChatbotRuleRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.ok("Chatbot rule updated", chatbotService.updateRule(id, request)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteRule(@PathVariable Long id) {
        chatbotService.deleteRule(id);
        return ResponseEntity.ok(ApiResponse.ok("Chatbot rule deleted", null));
    }
}
