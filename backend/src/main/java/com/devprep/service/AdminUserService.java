package com.devprep.service;

import com.devprep.common.PageResponse;
import com.devprep.dto.admin.AdminStatsDto;
import com.devprep.dto.admin.LoginLogDto;
import com.devprep.dto.admin.UpdateUserStatusRequest;
import com.devprep.dto.auth.UserSummaryDto;
import com.devprep.entity.LoginLog;
import com.devprep.entity.User;
import com.devprep.entity.enums.Role;
import com.devprep.entity.enums.UserStatus;
import com.devprep.exception.BadRequestException;
import com.devprep.exception.ResourceNotFoundException;
import com.devprep.repository.CourseModuleRepository;
import com.devprep.repository.CourseRepository;
import com.devprep.repository.EnrollmentRepository;
import com.devprep.repository.InterviewQuestionRepository;
import com.devprep.repository.LessonRepository;
import com.devprep.repository.LoginLogRepository;
import com.devprep.repository.QuestionRepository;
import com.devprep.repository.QuizAttemptRepository;
import com.devprep.repository.QuizRepository;
import com.devprep.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.List;

/**
 * Admin operations for platform analytics and student account management.
 */
@Service
public class AdminUserService {

    private final UserRepository userRepository;
    private final LoginLogRepository loginLogRepository;
    private final CourseRepository courseRepository;
    private final CourseModuleRepository moduleRepository;
    private final LessonRepository lessonRepository;
    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;
    private final QuizAttemptRepository attemptRepository;
    private final InterviewQuestionRepository interviewQuestionRepository;
    private final EnrollmentRepository enrollmentRepository;

    public AdminUserService(
            UserRepository userRepository,
            LoginLogRepository loginLogRepository,
            CourseRepository courseRepository,
            CourseModuleRepository moduleRepository,
            LessonRepository lessonRepository,
            QuizRepository quizRepository,
            QuestionRepository questionRepository,
            QuizAttemptRepository attemptRepository,
            InterviewQuestionRepository interviewQuestionRepository,
            EnrollmentRepository enrollmentRepository
    ) {
        this.userRepository = userRepository;
        this.loginLogRepository = loginLogRepository;
        this.courseRepository = courseRepository;
        this.moduleRepository = moduleRepository;
        this.lessonRepository = lessonRepository;
        this.quizRepository = quizRepository;
        this.questionRepository = questionRepository;
        this.attemptRepository = attemptRepository;
        this.interviewQuestionRepository = interviewQuestionRepository;
        this.enrollmentRepository = enrollmentRepository;
    }

    @Transactional(readOnly = true)
    public AdminStatsDto getPlatformStats() {
        Double avg = attemptRepository.findAverageScore();
        double roundedAvg = avg != null ? Math.round(avg * 10.0) / 10.0 : 0.0;
        Instant startOfToday = LocalDate.now(ZoneOffset.UTC).atStartOfDay().toInstant(ZoneOffset.UTC);
        long activeTodayFromLogs = loginLogRepository.countDistinctActiveUsersSince(startOfToday);
        long activeTodayFromUsers = userRepository.countByLastLoginAtGreaterThanEqual(startOfToday);
        long activeToday = Math.max(activeTodayFromLogs, activeTodayFromUsers);

        return new AdminStatsDto(
                userRepository.count(),
                userRepository.countByRole(Role.STUDENT),
                userRepository.countByRoleAndStatus(Role.STUDENT, UserStatus.ACTIVE),
                activeToday,
                courseRepository.count(),
                moduleRepository.count(),
                lessonRepository.count(),
                quizRepository.count(),
                questionRepository.count(),
                attemptRepository.count(),
                roundedAvg,
                interviewQuestionRepository.count(),
                enrollmentRepository.count()
        );
    }

    @Transactional(readOnly = true)
    public PageResponse<UserSummaryDto> listUsers(
            Role role,
            UserStatus status,
            String search,
            int page,
            int size
    ) {
        Pageable pageable = PageRequest.of(
                Math.max(0, page),
                size <= 0 ? 10 : Math.min(size, 50),
                Sort.by(Sort.Order.desc("lastLoginAt"), Sort.Order.desc("createdAt"))
        );
        String cleanSearch = (search == null || search.isBlank()) ? null : search.trim();
        Page<User> resultPage = userRepository.searchUsers(role, status, cleanSearch, pageable);
        List<UserSummaryDto> items = resultPage.getContent().stream()
                .map(UserSummaryDto::from)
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
    public PageResponse<LoginLogDto> listLoginLogs(String method, String search, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), size <= 0 ? 20 : Math.min(size, 100));
        String cleanMethod = (method == null || method.isBlank() || "ALL".equalsIgnoreCase(method))
                ? null
                : method.trim();
        String cleanSearch = (search == null || search.isBlank()) ? null : search.trim();
        Page<LoginLog> resultPage = loginLogRepository.searchLogs(cleanMethod, cleanSearch, pageable);
        List<LoginLogDto> items = resultPage.getContent().stream()
                .map(LoginLogDto::from)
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

    @Transactional
    public UserSummaryDto updateUserStatus(Long targetUserId, Long actingAdminId, UpdateUserStatusRequest request) {
        if (targetUserId.equals(actingAdminId)
                && (request.status() == UserStatus.INACTIVE
                || (request.role() != null && request.role() != Role.ADMIN))) {
            throw new BadRequestException("Administrators cannot deactivate or demote their own active account.");
        }

        User user = userRepository.findById(targetUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + targetUserId));
        user.setStatus(request.status());
        if (request.role() != null) {
            user.setRole(request.role());
        }
        return UserSummaryDto.from(userRepository.save(user));
    }
}
