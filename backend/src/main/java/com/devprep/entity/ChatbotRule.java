package com.devprep.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Entity
@Table(
        name = "chatbot_rules",
        uniqueConstraints = {
                @UniqueConstraint(name = "uk_chatbot_intent", columnNames = "intent_name")
        },
        indexes = {
                @Index(name = "idx_chatbot_priority", columnList = "priority")
        }
)
public class ChatbotRule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Intent name is required")
    @Size(max = 80)
    @Column(name = "intent_name", nullable = false, length = 80)
    private String intentName;

    @NotBlank(message = "Keywords are required")
    @Column(nullable = false, columnDefinition = "TEXT")
    private String keywords;

    @NotBlank(message = "Response template is required")
    @Column(name = "response_template", nullable = false, columnDefinition = "TEXT")
    private String responseTemplate;

    @Size(max = 160)
    @Column(name = "suggested_route", length = 160)
    private String suggestedRoute;

    @Size(max = 120)
    @Column(name = "suggested_label", length = 120)
    private String suggestedLabel;

    @Min(1)
    @Column(nullable = false)
    private Integer priority = 10;

    @Column(name = "is_active", nullable = false)
    private boolean active = true;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getIntentName() { return intentName; }
    public void setIntentName(String intentName) { this.intentName = intentName; }

    public String getKeywords() { return keywords; }
    public void setKeywords(String keywords) { this.keywords = keywords; }

    public String getResponseTemplate() { return responseTemplate; }
    public void setResponseTemplate(String responseTemplate) { this.responseTemplate = responseTemplate; }

    public String getSuggestedRoute() { return suggestedRoute; }
    public void setSuggestedRoute(String suggestedRoute) { this.suggestedRoute = suggestedRoute; }

    public String getSuggestedLabel() { return suggestedLabel; }
    public void setSuggestedLabel(String suggestedLabel) { this.suggestedLabel = suggestedLabel; }

    public Integer getPriority() { return priority; }
    public void setPriority(Integer priority) { this.priority = priority; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
