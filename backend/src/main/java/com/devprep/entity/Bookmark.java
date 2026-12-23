package com.devprep.entity;

import com.devprep.entity.enums.BookmarkItemType;
import com.devprep.entity.enums.RevisionStatus;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.validation.constraints.NotNull;

import java.time.Instant;

@Entity
@Table(
        name = "bookmarks",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_bookmarks_user_iq",
                        columnNames = {"user_id", "item_type", "interview_question_id"}
                ),
                @UniqueConstraint(
                        name = "uk_bookmarks_user_lesson",
                        columnNames = {"user_id", "item_type", "lesson_id"}
                )
        },
        indexes = {
                @Index(name = "idx_bookmarks_user_status", columnList = "user_id, revision_status")
        }
)
public class Bookmark {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "item_type", nullable = false, length = 30)
    private BookmarkItemType itemType;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "interview_question_id")
    private InterviewQuestion interviewQuestion;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lesson_id")
    private Lesson lesson;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "revision_status", nullable = false, length = 20)
    private RevisionStatus revisionStatus = RevisionStatus.PENDING;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public BookmarkItemType getItemType() { return itemType; }
    public void setItemType(BookmarkItemType itemType) { this.itemType = itemType; }

    public InterviewQuestion getInterviewQuestion() { return interviewQuestion; }
    public void setInterviewQuestion(InterviewQuestion interviewQuestion) { this.interviewQuestion = interviewQuestion; }

    public Lesson getLesson() { return lesson; }
    public void setLesson(Lesson lesson) { this.lesson = lesson; }

    public RevisionStatus getRevisionStatus() { return revisionStatus; }
    public void setRevisionStatus(RevisionStatus revisionStatus) { this.revisionStatus = revisionStatus; }

    public Instant getCreatedAt() { return createdAt; }
}
