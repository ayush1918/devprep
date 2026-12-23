package com.devprep.repository;

import com.devprep.entity.ChatbotRule;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ChatbotRuleRepository extends JpaRepository<ChatbotRule, Long> {
    List<ChatbotRule> findByActiveTrueOrderByPriorityAsc();
    Optional<ChatbotRule> findByIntentName(String intentName);
}
