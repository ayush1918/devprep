package com.devprep.service;

import com.devprep.dto.admin.AdminCourseRequest;
import com.devprep.dto.admin.AdminLessonRequest;
import com.devprep.dto.admin.AdminModuleRequest;
import com.devprep.dto.course.CourseSummaryDto;
import com.devprep.dto.course.LessonDetailsDto;
import com.devprep.dto.course.ModuleSummaryDto;
import com.devprep.entity.Course;
import com.devprep.entity.CourseModule;
import com.devprep.entity.Lesson;
import com.devprep.exception.ConflictException;
import com.devprep.exception.ResourceNotFoundException;
import com.devprep.repository.CourseModuleRepository;
import com.devprep.repository.CourseRepository;
import com.devprep.repository.LessonRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;
import java.util.Locale;

/**
 * Admin CRUD operations for courses, modules, and lessons.
 */
@Service
public class AdminContentService {

    private final CourseRepository courseRepository;
    private final CourseModuleRepository moduleRepository;
    private final LessonRepository lessonRepository;

    public AdminContentService(
            CourseRepository courseRepository,
            CourseModuleRepository moduleRepository,
            LessonRepository lessonRepository
    ) {
        this.courseRepository = courseRepository;
        this.moduleRepository = moduleRepository;
        this.lessonRepository = lessonRepository;
    }

    @Transactional(readOnly = true)
    public List<CourseSummaryDto> listAllCourses() {
        return courseRepository.findAllByOrderByRoadmapOrderAsc().stream()
                .map(this::toCourseSummary)
                .toList();
    }

    @Transactional
    public CourseSummaryDto createCourse(AdminCourseRequest request) {
        String slug = resolveSlug(request.slug(), request.title());
        if (courseRepository.existsBySlug(slug)) {
            throw new ConflictException("A course with slug '" + slug + "' already exists.");
        }
        Course course = new Course();
        applyCourseFields(course, request, slug);
        return toCourseSummary(courseRepository.save(course));
    }

    @Transactional
    public CourseSummaryDto updateCourse(Long courseId, AdminCourseRequest request) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));
        String slug = resolveSlug(request.slug(), request.title());
        courseRepository.findBySlug(slug)
                .filter(existing -> !existing.getId().equals(courseId))
                .ifPresent(existing -> {
                    throw new ConflictException("A course with slug '" + slug + "' already exists.");
                });

        applyCourseFields(course, request, slug);
        return toCourseSummary(courseRepository.save(course));
    }

    @Transactional
    public void deleteCourse(Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));
        courseRepository.delete(course);
    }

    @Transactional(readOnly = true)
    public List<ModuleSummaryDto> listModules(Long courseId) {
        if (courseId != null) {
            return moduleRepository.findByCourseIdOrderByOrderIndexAsc(courseId).stream()
                    .map(m -> new ModuleSummaryDto(m.getId(), m.getCourse().getId(), m.getTitle(), m.getDescription(), m.getOrderIndex(), List.of()))
                    .toList();
        }
        return moduleRepository.findAll().stream()
                .map(m -> new ModuleSummaryDto(m.getId(), m.getCourse().getId(), m.getTitle(), m.getDescription(), m.getOrderIndex(), List.of()))
                .toList();
    }

    @Transactional
    public ModuleSummaryDto createModule(AdminModuleRequest request) {
        Course course = courseRepository.findById(request.courseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + request.courseId()));
        CourseModule module = new CourseModule();
        module.setCourse(course);
        module.setTitle(request.title().trim());
        module.setDescription(request.description());
        module.setOrderIndex(request.orderIndex() != null ? request.orderIndex() : 1);
        CourseModule saved = moduleRepository.save(module);
        return new ModuleSummaryDto(saved.getId(), course.getId(), saved.getTitle(), saved.getDescription(), saved.getOrderIndex(), List.of());
    }

    @Transactional
    public ModuleSummaryDto updateModule(Long moduleId, AdminModuleRequest request) {
        CourseModule module = moduleRepository.findById(moduleId)
                .orElseThrow(() -> new ResourceNotFoundException("Module not found with id: " + moduleId));
        Course course = courseRepository.findById(request.courseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + request.courseId()));
        module.setCourse(course);
        module.setTitle(request.title().trim());
        module.setDescription(request.description());
        if (request.orderIndex() != null) {
            module.setOrderIndex(request.orderIndex());
        }
        CourseModule saved = moduleRepository.save(module);
        return new ModuleSummaryDto(saved.getId(), course.getId(), saved.getTitle(), saved.getDescription(), saved.getOrderIndex(), List.of());
    }

    @Transactional
    public void deleteModule(Long moduleId) {
        CourseModule module = moduleRepository.findById(moduleId)
                .orElseThrow(() -> new ResourceNotFoundException("Module not found with id: " + moduleId));
        moduleRepository.delete(module);
    }

    @Transactional(readOnly = true)
    public List<LessonDetailsDto> listLessons(Long moduleId) {
        List<Lesson> lessons = moduleId != null
                ? lessonRepository.findByModuleIdOrderByOrderIndexAsc(moduleId)
                : lessonRepository.findAll();
        return lessons.stream().map(this::toLessonDetailsDto).toList();
    }

    @Transactional
    public LessonDetailsDto createLesson(AdminLessonRequest request) {
        CourseModule module = moduleRepository.findById(request.moduleId())
                .orElseThrow(() -> new ResourceNotFoundException("Module not found with id: " + request.moduleId()));
        Lesson lesson = new Lesson();
        applyLessonFields(lesson, module, request);
        return toLessonDetailsDto(lessonRepository.save(lesson));
    }

    @Transactional
    public LessonDetailsDto updateLesson(Long lessonId, AdminLessonRequest request) {
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new ResourceNotFoundException("Lesson not found with id: " + lessonId));
        CourseModule module = moduleRepository.findById(request.moduleId())
                .orElseThrow(() -> new ResourceNotFoundException("Module not found with id: " + request.moduleId()));
        applyLessonFields(lesson, module, request);
        return toLessonDetailsDto(lessonRepository.save(lesson));
    }

    @Transactional
    public void deleteLesson(Long lessonId) {
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new ResourceNotFoundException("Lesson not found with id: " + lessonId));
        lessonRepository.delete(lesson);
    }

    private void applyCourseFields(Course course, AdminCourseRequest req, String slug) {
        course.setTitle(req.title().trim());
        course.setSlug(slug);
        course.setCategory(req.category().trim());
        course.setTrackPhase(req.trackPhase().trim());
        course.setDifficulty(req.difficulty());
        course.setShortDescription(req.shortDescription());
        course.setDescription(req.description());
        course.setRoadmapOrder(req.roadmapOrder() != null ? req.roadmapOrder() : 1);
        course.setEstimatedHours(req.estimatedHours() != null ? req.estimatedHours() : 10);
        course.setPublished(req.published() == null || req.published());
    }

    private void applyLessonFields(Lesson lesson, CourseModule module, AdminLessonRequest req) {
        lesson.setModule(module);
        lesson.setTitle(req.title().trim());
        lesson.setContent(req.content().trim());
        lesson.setCodeExample(req.codeExample());
        lesson.setOutputExample(req.outputExample());
        lesson.setKeyTakeaways(req.keyTakeaways() != null ? String.join("\n", req.keyTakeaways()) : null);
        lesson.setDurationMinutes(req.durationMinutes() != null ? req.durationMinutes() : 15);
        lesson.setOrderIndex(req.orderIndex() != null ? req.orderIndex() : 1);
    }

    private CourseSummaryDto toCourseSummary(Course course) {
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
                moduleRepository.countByCourseId(course.getId()),
                lessonRepository.countByModuleCourseId(course.getId())
        );
    }

    private LessonDetailsDto toLessonDetailsDto(Lesson lesson) {
        CourseModule mod = lesson.getModule();
        Course course = mod.getCourse();
        List<String> takeaways = lesson.getKeyTakeaways() == null || lesson.getKeyTakeaways().isBlank()
                ? List.of()
                : Arrays.stream(lesson.getKeyTakeaways().split("\\r?\\n"))
                        .map(String::trim)
                        .filter(s -> !s.isEmpty())
                        .toList();

        return new LessonDetailsDto(
                lesson.getId(),
                mod.getId(),
                mod.getTitle(),
                course.getId(),
                course.getTitle(),
                lesson.getTitle(),
                lesson.getContent(),
                lesson.getCodeExample(),
                lesson.getOutputExample(),
                takeaways,
                lesson.getDurationMinutes(),
                lesson.getOrderIndex(),
                false,
                null,
                null,
                null
        );
    }

    private static String resolveSlug(String rawSlug, String title) {
        String source = (rawSlug != null && !rawSlug.isBlank()) ? rawSlug : title;
        String slug = source.trim().toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-+|-+$", "");
        return slug.isEmpty() ? "course" : slug;
    }
}
