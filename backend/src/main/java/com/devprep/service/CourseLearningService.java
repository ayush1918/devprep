package com.devprep.service;

import com.devprep.dto.course.CourseDetailsDto;
import com.devprep.dto.course.CourseSummaryDto;
import com.devprep.dto.course.EnrollmentDto;
import com.devprep.dto.course.LessonCompletionDto;
import com.devprep.dto.course.LessonDetailsDto;
import com.devprep.dto.course.LessonSummaryDto;
import com.devprep.dto.course.ModuleSummaryDto;
import com.devprep.entity.Course;
import com.devprep.entity.CourseModule;
import com.devprep.entity.Enrollment;
import com.devprep.entity.Lesson;
import com.devprep.entity.LessonProgress;
import com.devprep.entity.User;
import com.devprep.entity.enums.CourseDifficulty;
import com.devprep.exception.ConflictException;
import com.devprep.exception.ResourceNotFoundException;
import com.devprep.repository.CourseModuleRepository;
import com.devprep.repository.CourseRepository;
import com.devprep.repository.EnrollmentRepository;
import com.devprep.repository.LessonProgressRepository;
import com.devprep.repository.LessonRepository;
import com.devprep.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Business logic for browsing published courses, navigating modules/lessons,
 * managing student enrollments, and tracking lesson completion progress.
 */
@Service
public class CourseLearningService {

    private final CourseRepository courseRepository;
    private final CourseModuleRepository moduleRepository;
    private final LessonRepository lessonRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final LessonProgressRepository lessonProgressRepository;
    private final UserRepository userRepository;

    public CourseLearningService(
            CourseRepository courseRepository,
            CourseModuleRepository moduleRepository,
            LessonRepository lessonRepository,
            EnrollmentRepository enrollmentRepository,
            LessonProgressRepository lessonProgressRepository,
            UserRepository userRepository
    ) {
        this.courseRepository = courseRepository;
        this.moduleRepository = moduleRepository;
        this.lessonRepository = lessonRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.lessonProgressRepository = lessonProgressRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<CourseSummaryDto> getPublicCatalog(String category, CourseDifficulty difficulty, String search) {
        List<Course> base = difficulty != null
                ? courseRepository.findByPublishedTrueAndDifficultyOrderByRoadmapOrderAsc(difficulty)
                : courseRepository.findByPublishedTrueOrderByRoadmapOrderAsc();

        String normalizedCategory = normalizeFilter(category);
        String normalizedSearch = normalizeFilter(search);

        return base.stream()
                .filter(course -> normalizedCategory == null
                        || course.getCategory().toLowerCase(Locale.ROOT).equals(normalizedCategory))
                .filter(course -> normalizedSearch == null || matchesSearch(course, normalizedSearch))
                .map(this::toCourseSummary)
                .toList();
    }

    @Transactional(readOnly = true)
    public CourseDetailsDto getCourseDetails(Long courseId, Long userIdOrNull) {
        Course course = findPublishedCourseOrThrow(courseId);
        List<CourseModule> orderedModules = moduleRepository.findByCourseIdOrderByOrderIndexAsc(courseId);
        List<Lesson> orderedLessons = lessonRepository.findByModuleCourseIdOrderByModuleOrderIndexAscOrderIndexAsc(courseId);

        Set<Long> completedIds = userIdOrNull != null
                ? getCompletedLessonIds(userIdOrNull)
                : Collections.emptySet();

        List<ModuleSummaryDto> moduleDtos = orderedModules.stream()
                .map(mod -> {
                    List<LessonSummaryDto> modLessons = orderedLessons.stream()
                            .filter(lesson -> lesson.getModule().getId().equals(mod.getId()))
                            .map(lesson -> new LessonSummaryDto(
                                    lesson.getId(),
                                    mod.getId(),
                                    lesson.getTitle(),
                                    lesson.getDurationMinutes(),
                                    lesson.getOrderIndex(),
                                    completedIds.contains(lesson.getId())
                            ))
                            .toList();
                    return new ModuleSummaryDto(
                            mod.getId(),
                            course.getId(),
                            mod.getTitle(),
                            mod.getDescription(),
                            mod.getOrderIndex(),
                            modLessons
                    );
                })
                .toList();

        int totalLessons = orderedLessons.size();
        int completedCount = (int) orderedLessons.stream()
                .filter(lesson -> completedIds.contains(lesson.getId()))
                .count();
        int progressPercent = calculatePercent(completedCount, totalLessons);
        boolean enrolled = userIdOrNull != null && enrollmentRepository.existsByUserIdAndCourseId(userIdOrNull, courseId);

        CourseSummaryDto summary = new CourseSummaryDto(
                course.getId(),
                course.getTitle(),
                course.getSlug(),
                course.getCategory(),
                course.getTrackPhase(),
                course.getDifficulty(),
                course.getShortDescription(),
                course.getDescription(),
                course.getRoadmapOrder(),
                course.getEstimatedHours(),
                course.isPublished(),
                orderedModules.size(),
                totalLessons
        );

        return new CourseDetailsDto(summary, moduleDtos, enrolled, completedCount, totalLessons, progressPercent);
    }

    @Transactional(readOnly = true)
    public LessonDetailsDto getLessonDetails(Long lessonId, Long userId) {
        Lesson lesson = findLessonInPublishedCourseOrThrow(lessonId);
        CourseModule module = lesson.getModule();
        Course course = module.getCourse();

        List<Lesson> courseLessons = lessonRepository.findByModuleCourseIdOrderByModuleOrderIndexAscOrderIndexAsc(course.getId());
        int currentIdx = -1;
        for (int i = 0; i < courseLessons.size(); i++) {
            if (courseLessons.get(i).getId().equals(lesson.getId())) {
                currentIdx = i;
                break;
            }
        }
        Long previousLessonId = currentIdx > 0 ? courseLessons.get(currentIdx - 1).getId() : null;
        Long nextLessonId = (currentIdx >= 0 && currentIdx < courseLessons.size() - 1)
                ? courseLessons.get(currentIdx + 1).getId()
                : null;

        LessonProgress progress = lessonProgressRepository.findByUserIdAndLessonId(userId, lessonId).orElse(null);
        boolean completed = progress != null && progress.isCompleted();
        Instant completedAt = completed ? progress.getCompletedAt() : null;

        return new LessonDetailsDto(
                lesson.getId(),
                module.getId(),
                module.getTitle(),
                course.getId(),
                course.getTitle(),
                lesson.getTitle(),
                lesson.getContent(),
                lesson.getCodeExample(),
                lesson.getOutputExample(),
                parseTakeaways(lesson.getKeyTakeaways()),
                lesson.getDurationMinutes(),
                lesson.getOrderIndex(),
                completed,
                completedAt,
                previousLessonId,
                nextLessonId
        );
    }

    @Transactional
    public EnrollmentDto enrollInCourse(Long userId, Long courseId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User account not found."));
        Course course = findPublishedCourseOrThrow(courseId);

        if (enrollmentRepository.existsByUserIdAndCourseId(userId, courseId)) {
            throw new ConflictException("You are already enrolled in this course.");
        }

        int totalLessons = Math.toIntExact(lessonRepository.countByModuleCourseId(courseId));
        int completedLessons = Math.toIntExact(
                lessonProgressRepository.countByUserIdAndCompletedTrueAndLessonModuleCourseId(userId, courseId)
        );
        int progressPercent = calculatePercent(completedLessons, totalLessons);

        Enrollment enrollment = new Enrollment();
        enrollment.setUser(user);
        enrollment.setCourse(course);
        enrollment.setProgressPercent(progressPercent);
        Enrollment saved = enrollmentRepository.save(enrollment);

        return toEnrollmentDto(saved, completedLessons, totalLessons);
    }

    @Transactional(readOnly = true)
    public List<EnrollmentDto> getMyEnrollments(Long userId) {
        return enrollmentRepository.findByUserId(userId).stream()
                .map(enrollment -> {
                    Long courseId = enrollment.getCourse().getId();
                    int totalLessons = Math.toIntExact(lessonRepository.countByModuleCourseId(courseId));
                    int completedLessons = Math.toIntExact(
                            lessonProgressRepository.countByUserIdAndCompletedTrueAndLessonModuleCourseId(userId, courseId)
                    );
                    return toEnrollmentDto(enrollment, completedLessons, totalLessons);
                })
                .toList();
    }

    @Transactional
    public LessonCompletionDto toggleLessonCompletion(Long userId, Long lessonId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User account not found."));
        Lesson lesson = findLessonInPublishedCourseOrThrow(lessonId);
        Long courseId = lesson.getModule().getCourse().getId();

        LessonProgress progress = lessonProgressRepository.findByUserIdAndLessonId(userId, lessonId)
                .orElseGet(() -> {
                    LessonProgress lp = new LessonProgress();
                    lp.setUser(user);
                    lp.setLesson(lesson);
                    lp.setCompleted(false);
                    return lp;
                });

        boolean nextCompleted = !progress.isCompleted();
        Instant nextCompletedAt = nextCompleted ? Instant.now() : null;
        progress.setCompleted(nextCompleted);
        progress.setCompletedAt(nextCompletedAt);
        lessonProgressRepository.save(progress);

        int totalLessons = Math.toIntExact(lessonRepository.countByModuleCourseId(courseId));
        int completedLessons = Math.toIntExact(
                lessonProgressRepository.countByUserIdAndCompletedTrueAndLessonModuleCourseId(userId, courseId)
        );
        int progressPercent = calculatePercent(completedLessons, totalLessons);

        // Keep enrollment progress_percent synchronized with actual lesson completions
        enrollmentRepository.findByUserIdAndCourseId(userId, courseId).ifPresent(enrollment -> {
            enrollment.setProgressPercent(progressPercent);
            enrollmentRepository.save(enrollment);
        });

        return new LessonCompletionDto(
                lessonId,
                courseId,
                nextCompleted,
                nextCompletedAt,
                completedLessons,
                totalLessons,
                progressPercent
        );
    }

    private CourseSummaryDto toCourseSummary(Course course) {
        long modCount = moduleRepository.countByCourseId(course.getId());
        long lessonCount = lessonRepository.countByModuleCourseId(course.getId());
        return new CourseSummaryDto(
                course.getId(),
                course.getTitle(),
                course.getSlug(),
                course.getCategory(),
                course.getTrackPhase(),
                course.getDifficulty(),
                course.getShortDescription(),
                course.getDescription(),
                course.getRoadmapOrder(),
                course.getEstimatedHours(),
                course.isPublished(),
                modCount,
                lessonCount
        );
    }

    private EnrollmentDto toEnrollmentDto(Enrollment enrollment, int completedLessons, int totalLessons) {
        Course course = enrollment.getCourse();
        int livePercent = totalLessons > 0 ? calculatePercent(completedLessons, totalLessons) : enrollment.getProgressPercent();
        return new EnrollmentDto(
                enrollment.getId(),
                course.getId(),
                course.getTitle(),
                course.getSlug(),
                course.getCategory(),
                course.getTrackPhase(),
                course.getDifficulty(),
                livePercent,
                completedLessons,
                totalLessons,
                enrollment.getEnrolledAt()
        );
    }

    private Course findPublishedCourseOrThrow(Long courseId) {
        return courseRepository.findByIdAndPublishedTrue(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));
    }

    private Lesson findLessonInPublishedCourseOrThrow(Long lessonId) {
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new ResourceNotFoundException("Lesson not found with id: " + lessonId));
        if (!lesson.getModule().getCourse().isPublished()) {
            throw new ResourceNotFoundException("Lesson not found with id: " + lessonId);
        }
        return lesson;
    }

    private Set<Long> getCompletedLessonIds(Long userId) {
        return lessonProgressRepository.findByUserIdAndCompletedTrue(userId).stream()
                .map(lp -> lp.getLesson().getId())
                .collect(Collectors.toSet());
    }

    private static int calculatePercent(int completed, int total) {
        if (total <= 0) {
            return 0;
        }
        return (int) Math.round((completed * 100.0) / total);
    }

    private static String normalizeFilter(String value) {
        if (value == null || value.isBlank() || "all".equalsIgnoreCase(value.trim())) {
            return null;
        }
        return value.trim().toLowerCase(Locale.ROOT);
    }

    private static boolean matchesSearch(Course course, String query) {
        return contains(course.getTitle(), query)
                || contains(course.getCategory(), query)
                || contains(course.getShortDescription(), query)
                || contains(course.getTrackPhase(), query);
    }

    private static boolean contains(String field, String query) {
        return field != null && field.toLowerCase(Locale.ROOT).contains(query);
    }

    private static List<String> parseTakeaways(String raw) {
        if (raw == null || raw.isBlank()) {
            return List.of();
        }
        return Arrays.stream(raw.split("\\r?\\n"))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList();
    }
}
