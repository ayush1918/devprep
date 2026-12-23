package com.devprep.service;

import com.devprep.common.PageResponse;
import com.devprep.dto.interview.BookmarkDto;
import com.devprep.dto.interview.InterviewQuestionDto;
import com.devprep.dto.interview.RevisionStatusRequest;
import com.devprep.dto.interview.ToggleBookmarkRequest;
import com.devprep.entity.Bookmark;
import com.devprep.entity.InterviewQuestion;
import com.devprep.entity.Lesson;
import com.devprep.entity.User;
import com.devprep.entity.enums.BookmarkItemType;
import com.devprep.entity.enums.Difficulty;
import com.devprep.entity.enums.RevisionStatus;
import com.devprep.exception.ResourceNotFoundException;
import com.devprep.repository.BookmarkRepository;
import com.devprep.repository.InterviewQuestionRepository;
import com.devprep.repository.LessonRepository;
import com.devprep.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Business logic for searching the technical interview question library
 * and managing student bookmarks and revision statuses.
 */
@Service
public class InterviewPrepService {

    private final InterviewQuestionRepository interviewQuestionRepository;
    private final BookmarkRepository bookmarkRepository;
    private final LessonRepository lessonRepository;
    private final UserRepository userRepository;

    public InterviewPrepService(
            InterviewQuestionRepository interviewQuestionRepository,
            BookmarkRepository bookmarkRepository,
            LessonRepository lessonRepository,
            UserRepository userRepository
    ) {
        this.interviewQuestionRepository = interviewQuestionRepository;
        this.bookmarkRepository = bookmarkRepository;
        this.lessonRepository = lessonRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public PageResponse<InterviewQuestionDto> searchQuestions(
            Long userId,
            String technology,
            String topic,
            Difficulty difficulty,
            String search,
            int page,
            int size
    ) {
        Pageable pageable = PageRequest.of(
                Math.max(0, page),
                clampSize(size),
                Sort.by(Sort.Direction.ASC, "id")
        );

        Page<InterviewQuestion> resultPage = interviewQuestionRepository.searchFiltered(
                normalizeFilter(technology),
                normalizeFilter(topic),
                difficulty,
                normalizeSearch(search),
                pageable
        );

        Map<Long, Bookmark> bookmarksByQuestionId = bookmarkRepository
                .findByUserIdAndItemTypeOrderByCreatedAtDesc(userId, BookmarkItemType.INTERVIEW_QUESTION)
                .stream()
                .filter(b -> b.getInterviewQuestion() != null)
                .collect(Collectors.toMap(
                        b -> b.getInterviewQuestion().getId(),
                        b -> b,
                        (existing, replacement) -> existing
                ));

        List<InterviewQuestionDto> items = resultPage.getContent().stream()
                .map(iq -> {
                    Bookmark bm = bookmarksByQuestionId.get(iq.getId());
                    return new InterviewQuestionDto(
                            iq.getId(),
                            iq.getTechnology(),
                            iq.getTopic(),
                            iq.getDifficulty(),
                            iq.getQuestionText(),
                            iq.getAnswerText(),
                            iq.getCodeExample(),
                            bm != null,
                            bm != null ? bm.getRevisionStatus() : null
                    );
                })
                .toList();

        return new PageResponse<>(
                items,
                resultPage.getNumber(),
                resultPage.getSize(),
                resultPage.getTotalElements(),
                resultPage.getTotalPages(),
                resultPage.isLast()
        );
    }

    @Transactional(readOnly = true)
    public List<BookmarkDto> getMyBookmarks(Long userId, BookmarkItemType itemType) {
        List<Bookmark> list = itemType != null
                ? bookmarkRepository.findByUserIdAndItemTypeOrderByCreatedAtDesc(userId, itemType)
                : bookmarkRepository.findByUserIdOrderByCreatedAtDesc(userId);
        return list.stream().map(this::toBookmarkDto).toList();
    }

    @Transactional
    public boolean toggleBookmark(Long userId, ToggleBookmarkRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User account not found."));

        Optional<Bookmark> existing = findBookmark(userId, request.itemType(), request.itemId());
        if (existing.isPresent()) {
            bookmarkRepository.delete(existing.get());
            return false;
        }

        Bookmark bookmark = buildBookmark(user, request.itemType(), request.itemId(), RevisionStatus.PENDING);
        bookmarkRepository.save(bookmark);
        return true;
    }

    @Transactional
    public BookmarkDto updateRevisionStatus(Long userId, RevisionStatusRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User account not found."));

        Bookmark bookmark = findBookmark(userId, request.itemType(), request.itemId())
                .orElseGet(() -> buildBookmark(user, request.itemType(), request.itemId(), RevisionStatus.PENDING));

        RevisionStatus nextStatus = request.revisionStatus() != null
                ? request.revisionStatus()
                : (bookmark.getId() != null && bookmark.getRevisionStatus() == RevisionStatus.REVISED
                        ? RevisionStatus.PENDING
                        : RevisionStatus.REVISED);

        bookmark.setRevisionStatus(nextStatus);
        Bookmark saved = bookmarkRepository.save(bookmark);
        return toBookmarkDto(saved);
    }

    private Optional<Bookmark> findBookmark(Long userId, BookmarkItemType itemType, Long itemId) {
        return switch (itemType) {
            case INTERVIEW_QUESTION -> bookmarkRepository.findByUserIdAndItemTypeAndInterviewQuestionId(
                    userId, itemType, itemId
            );
            case LESSON -> bookmarkRepository.findByUserIdAndItemTypeAndLessonId(
                    userId, itemType, itemId
            );
        };
    }

    private Bookmark buildBookmark(User user, BookmarkItemType itemType, Long itemId, RevisionStatus status) {
        Bookmark bookmark = new Bookmark();
        bookmark.setUser(user);
        bookmark.setItemType(itemType);
        bookmark.setRevisionStatus(status);
        switch (itemType) {
            case INTERVIEW_QUESTION -> {
                InterviewQuestion iq = interviewQuestionRepository.findById(itemId)
                        .orElseThrow(() -> new ResourceNotFoundException("Interview question not found with id: " + itemId));
                bookmark.setInterviewQuestion(iq);
            }
            case LESSON -> {
                Lesson lesson = lessonRepository.findById(itemId)
                        .orElseThrow(() -> new ResourceNotFoundException("Lesson not found with id: " + itemId));
                bookmark.setLesson(lesson);
            }
        }
        return bookmark;
    }

    private BookmarkDto toBookmarkDto(Bookmark bookmark) {
        if (bookmark.getItemType() == BookmarkItemType.INTERVIEW_QUESTION && bookmark.getInterviewQuestion() != null) {
            InterviewQuestion iq = bookmark.getInterviewQuestion();
            return new BookmarkDto(
                    bookmark.getId(),
                    bookmark.getItemType(),
                    iq.getId(),
                    iq.getQuestionText(),
                    iq.getTechnology() + " · " + iq.getTopic(),
                    bookmark.getRevisionStatus(),
                    bookmark.getCreatedAt()
            );
        }
        Lesson lesson = bookmark.getLesson();
        return new BookmarkDto(
                bookmark.getId(),
                bookmark.getItemType(),
                lesson != null ? lesson.getId() : null,
                lesson != null ? lesson.getTitle() : "Lesson",
                lesson != null ? lesson.getModule().getCourse().getTitle() + " · " + lesson.getModule().getTitle() : "",
                bookmark.getRevisionStatus(),
                bookmark.getCreatedAt()
        );
    }

    private static String normalizeFilter(String value) {
        if (value == null || value.isBlank() || "all".equalsIgnoreCase(value.trim())) {
            return null;
        }
        return value.trim();
    }

    private static String normalizeSearch(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        return value.trim();
    }

    private static int clampSize(int size) {
        if (size <= 0) return 10;
        return Math.min(size, 50);
    }
}
