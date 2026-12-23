package com.devprep.service;

import com.devprep.dto.chatbot.AdminChatbotRuleRequest;
import com.devprep.dto.chatbot.ChatbotReplyDto;
import com.devprep.dto.chatbot.ChatbotRuleDto;
import com.devprep.entity.ChatbotRule;
import com.devprep.exception.ConflictException;
import com.devprep.exception.ResourceNotFoundException;
import com.devprep.repository.ChatbotRuleRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.regex.Pattern;

/**
 * Rule-based chatbot engine matching database-configured intents and keywords
 * with zero external AI dependencies.
 */
@Service
public class ChatbotService {

    private final ChatbotRuleRepository chatbotRuleRepository;

    public ChatbotService(ChatbotRuleRepository chatbotRuleRepository) {
        this.chatbotRuleRepository = chatbotRuleRepository;
    }

    @Transactional(readOnly = true)
    public ChatbotReplyDto ask(String message) {
        String normalized = message.trim().toLowerCase(Locale.ROOT);
        List<ChatbotRule> activeRules = chatbotRuleRepository.findByActiveTrueOrderByPriorityAsc();

        ChatbotRule bestRule = null;
        int bestScore = 0;

        for (ChatbotRule rule : activeRules) {
            int score = scoreRule(normalized, parseKeywords(rule.getKeywords()));
            if (score > bestScore
                    || (score > 0 && score == bestScore && bestRule != null
                    && rule.getPriority() < bestRule.getPriority())) {
                bestScore = score;
                bestRule = rule;
            }
        }

        if (bestRule != null) {
            return new ChatbotReplyDto(
                    bestRule.getIntentName(),
                    bestRule.getResponseTemplate(),
                    bestRule.getSuggestedRoute(),
                    bestRule.getSuggestedLabel(),
                    true
            );
        }

        return builtInFallback(normalized);
    }

    @Transactional(readOnly = true)
    public List<String> getStarterSuggestions() {
        List<ChatbotRule> rules = chatbotRuleRepository.findByActiveTrueOrderByPriorityAsc();
        if (rules.isEmpty()) {
            return List.of(
                    "Core Java OOPs & Collections",
                    "Spring Boot REST APIs & JWT",
                    "Java Full Stack Roadmap",
                    "Timed Quizzes & Interview Prep"
            );
        }
        return rules.stream()
                .map(ChatbotRule::getSuggestedLabel)
                .filter(label -> label != null && !label.isBlank())
                .distinct()
                .limit(5)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ChatbotRuleDto> listAllRules() {
        return chatbotRuleRepository.findAll().stream()
                .sorted(Comparator.comparing(ChatbotRule::getPriority).thenComparing(ChatbotRule::getId))
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public ChatbotRuleDto createRule(AdminChatbotRuleRequest request) {
        String intent = request.intentName().trim().toUpperCase(Locale.ROOT);
        if (chatbotRuleRepository.findByIntentName(intent).isPresent()) {
            throw new ConflictException("Chatbot rule already exists for intent: " + intent);
        }
        ChatbotRule rule = new ChatbotRule();
        applyFields(rule, request, intent);
        return toDto(chatbotRuleRepository.save(rule));
    }

    @Transactional
    public ChatbotRuleDto updateRule(Long id, AdminChatbotRuleRequest request) {
        ChatbotRule rule = chatbotRuleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Chatbot rule not found with id: " + id));
        String intent = request.intentName().trim().toUpperCase(Locale.ROOT);
        chatbotRuleRepository.findByIntentName(intent)
                .filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> {
                    throw new ConflictException("Chatbot rule already exists for intent: " + intent);
                });

        applyFields(rule, request, intent);
        return toDto(chatbotRuleRepository.save(rule));
    }

    @Transactional
    public void deleteRule(Long id) {
        ChatbotRule rule = chatbotRuleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Chatbot rule not found with id: " + id));
        chatbotRuleRepository.delete(rule);
    }

    private void applyFields(ChatbotRule rule, AdminChatbotRuleRequest req, String intent) {
        rule.setIntentName(intent);
        rule.setKeywords(String.join(",", req.keywords().stream()
                .map(k -> k.trim().toLowerCase(Locale.ROOT))
                .filter(k -> !k.isEmpty())
                .toList()));
        rule.setResponseTemplate(req.responseTemplate().trim());
        rule.setSuggestedRoute(req.suggestedRoute());
        rule.setSuggestedLabel(req.suggestedLabel());
        rule.setPriority(req.priority() != null ? req.priority() : 10);
        rule.setActive(req.active() == null || req.active());
    }

    private ChatbotRuleDto toDto(ChatbotRule rule) {
        return new ChatbotRuleDto(
                rule.getId(),
                rule.getIntentName(),
                parseKeywords(rule.getKeywords()),
                rule.getResponseTemplate(),
                rule.getSuggestedRoute(),
                rule.getSuggestedLabel(),
                rule.getPriority(),
                rule.isActive()
        );
    }

    private static int scoreRule(String input, List<String> keywords) {
        int score = 0;
        for (String kw : keywords) {
            if (kw.isEmpty()) continue;
            if (kw.contains(" ")) {
                if (input.contains(kw)) {
                    score += 2;
                }
            } else {
                Pattern wordPattern = Pattern.compile("\\b" + Pattern.quote(kw) + "\\b");
                if (wordPattern.matcher(input).find()) {
                    score += 2;
                } else if (input.contains(kw) && kw.length() >= 4) {
                    score += 1;
                }
            }
        }
        return score;
    }

    private static List<String> parseKeywords(String raw) {
        if (raw == null || raw.isBlank()) {
            return List.of();
        }
        return Arrays.stream(raw.split(","))
                .map(s -> s.trim().toLowerCase(Locale.ROOT))
                .filter(s -> !s.isEmpty())
                .toList();
    }

    private static ChatbotReplyDto builtInFallback(String input) {
        if (input.contains("quiz") || input.contains("mcq") || input.contains("test")) {
            return new ChatbotReplyDto(
                    "QUIZ_NAVIGATION",
                    "Test your skills with topic-wise Easy, Medium, and Hard timed MCQ assessments with post-submit explanations.",
                    "/student/quizzes",
                    "Practice Quizzes",
                    true
            );
        }
        if (input.contains("interview") || input.contains("question") || input.contains("bookmark")) {
            return new ChatbotReplyDto(
                    "INTERVIEW_PREP",
                    "Browse the searchable Technical Interview Library filtered by technology and difficulty, and track revision status.",
                    "/student/interview-prep",
                    "Open Interview Prep",
                    true
            );
        }
        if (input.contains("spring") || input.contains("security") || input.contains("jwt") || input.contains("boot")) {
            return new ChatbotReplyDto(
                    "SPRING_ECOSYSTEM",
                    "Follow Spring Framework (IoC & AOP) -> Spring Boot (REST & Validation) -> Spring Security (BCrypt & JWT).",
                    "/student/courses/7",
                    "Open Spring Boot Course",
                    true
            );
        }
        if (input.contains("java") || input.contains("oop") || input.contains("collection") || input.contains("thread")) {
            return new ChatbotReplyDto(
                    "CORE_JAVA",
                    "Start with Core Java (Lang Fundamentals, OOPs, Core Java Library & Java 8 Lambdas) and then Multithreading.",
                    "/student/courses/1",
                    "Open Core Java Course",
                    true
            );
        }
        return new ChatbotReplyDto(
                "FALLBACK",
                "I can guide you to the 19-stage Java Full Stack Roadmap, Core Java, Spring Boot, SQL, Timed Quizzes, or Interview Prep. Ask about any topic!",
                "/roadmap",
                "Explore Java Roadmap",
                false
        );
    }
}
