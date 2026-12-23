package com.devprep.service;

import com.devprep.dto.chatbot.AdminChatbotRuleRequest;
import com.devprep.dto.chatbot.ChatbotReplyDto;
import com.devprep.entity.ChatbotRule;
import com.devprep.exception.ConflictException;
import com.devprep.repository.ChatbotRuleRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ChatbotServiceTest {

    @Mock
    private ChatbotRuleRepository chatbotRuleRepository;

    @InjectMocks
    private ChatbotService chatbotService;

    @Test
    void askMatchesHighestScoringDatabaseRule() {
        ChatbotRule javaRule = new ChatbotRule();
        javaRule.setId(1L);
        javaRule.setIntentName("CORE_JAVA");
        javaRule.setKeywords("java,oop,hashmap");
        javaRule.setResponseTemplate("Start with Core Java OOP and HashMap internals.");
        javaRule.setSuggestedRoute("/student/courses/1");
        javaRule.setSuggestedLabel("Open Core Java");
        javaRule.setPriority(2);
        javaRule.setActive(true);

        ChatbotRule springRule = new ChatbotRule();
        springRule.setId(2L);
        springRule.setIntentName("SPRING_BOOT");
        springRule.setKeywords("spring,spring boot,jwt");
        springRule.setResponseTemplate("Learn Spring Boot REST and JWT security.");
        springRule.setSuggestedRoute("/student/courses/7");
        springRule.setSuggestedLabel("Open Spring Boot");
        springRule.setPriority(1);
        springRule.setActive(true);

        when(chatbotRuleRepository.findByActiveTrueOrderByPriorityAsc()).thenReturn(List.of(springRule, javaRule));

        ChatbotReplyDto reply = chatbotService.ask("How should I start Spring Boot and JWT?");

        assertTrue(reply.matched());
        assertEquals("SPRING_BOOT", reply.intentName());
        assertEquals("/student/courses/7", reply.suggestedRoute());
    }

    @Test
    void askReturnsFallbackWhenNoRuleOrBuiltinTopicMatches() {
        when(chatbotRuleRepository.findByActiveTrueOrderByPriorityAsc()).thenReturn(List.of());

        ChatbotReplyDto reply = chatbotService.ask("Tell me the weather today");

        assertFalse(reply.matched());
        assertEquals("FALLBACK", reply.intentName());
        assertEquals("/roadmap", reply.suggestedRoute());
    }

    @Test
    void createRuleThrowsConflictForDuplicateIntent() {
        when(chatbotRuleRepository.findByIntentName("SPRING_BOOT")).thenReturn(Optional.of(new ChatbotRule()));

        AdminChatbotRuleRequest request = new AdminChatbotRuleRequest(
                "spring_boot", List.of("spring"), "Reply", "/student/courses/7", "Spring", 1, true
        );

        assertThrows(ConflictException.class, () -> chatbotService.createRule(request));
    }
}
