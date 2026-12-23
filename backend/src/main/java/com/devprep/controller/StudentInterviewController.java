package com.devprep.controller;

import com.devprep.common.ApiResponse;
import com.devprep.common.PageResponse;
import com.devprep.dto.interview.BookmarkDto;
import com.devprep.dto.interview.InterviewQuestionDto;
import com.devprep.dto.interview.RevisionStatusRequest;
import com.devprep.dto.interview.ToggleBookmarkRequest;
import com.devprep.entity.enums.BookmarkItemType;
import com.devprep.entity.enums.Difficulty;
import com.devprep.security.UserPrincipal;
import com.devprep.service.InterviewPrepService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * Authenticated student endpoints for searchable interview questions, bookmarks, and revision tracking.
 */
@RestController
@RequestMapping("/api/student")
public class StudentInterviewController {

    private final InterviewPrepService interviewPrepService;

    public StudentInterviewController(InterviewPrepService interviewPrepService) {
        this.interviewPrepService = interviewPrepService;
    }

    @GetMapping("/interview-questions")
    public ResponseEntity<ApiResponse<PageResponse<InterviewQuestionDto>>> searchInterviewQuestions(
            @RequestParam(required = false) String technology,
            @RequestParam(required = false) String topic,
            @RequestParam(required = false) Difficulty difficulty,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                interviewPrepService.searchQuestions(
                        principal.getId(), technology, topic, difficulty, search, page, size
                )
        ));
    }

    @GetMapping("/bookmarks")
    public ResponseEntity<ApiResponse<List<BookmarkDto>>> listBookmarks(
            @RequestParam(required = false) BookmarkItemType itemType,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                interviewPrepService.getMyBookmarks(principal.getId(), itemType)
        ));
    }

    @PostMapping("/bookmarks/toggle")
    public ResponseEntity<ApiResponse<Map<String, Boolean>>> toggleBookmark(
            @Valid @RequestBody ToggleBookmarkRequest request,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        boolean bookmarked = interviewPrepService.toggleBookmark(principal.getId(), request);
        String msg = bookmarked ? "Bookmark saved" : "Bookmark removed";
        return ResponseEntity.ok(ApiResponse.ok(msg, Map.of("bookmarked", bookmarked)));
    }

    @PatchMapping("/bookmarks/revision")
    public ResponseEntity<ApiResponse<BookmarkDto>> updateRevisionStatus(
            @Valid @RequestBody RevisionStatusRequest request,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                "Revision status updated",
                interviewPrepService.updateRevisionStatus(principal.getId(), request)
        ));
    }
}
