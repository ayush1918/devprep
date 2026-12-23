package com.devprep.service;

import com.devprep.dto.course.CourseSummaryDto;
import com.devprep.dto.course.LessonCompletionDto;
import com.devprep.dto.course.LessonDetailsDto;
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
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CourseLearningServiceTest {

    @Mock private CourseRepository courseRepository;
    @Mock private CourseModuleRepository moduleRepository;
    @Mock private LessonRepository lessonRepository;
    @Mock private EnrollmentRepository enrollmentRepository;
    @Mock private LessonProgressRepository lessonProgressRepository;
    @Mock private UserRepository userRepository;

    @InjectMocks
    private CourseLearningService service;

    @Test
    void getPublicCatalogFiltersByCategoryAndSearch() {
        Course java = course(1L, "Core Java", "Core Java", CourseDifficulty.BEGINNER, true);
        Course spring = course(2L, "Spring Boot", "Spring Boot", CourseDifficulty.INTERMEDIATE, true);

        when(courseRepository.findByPublishedTrueOrderByRoadmapOrderAsc()).thenReturn(List.of(java, spring));
        when(moduleRepository.countByCourseId(any())).thenReturn(2L);
        when(lessonRepository.countByModuleCourseId(any())).thenReturn(4L);

        List<CourseSummaryDto> filtered = service.getPublicCatalog("Spring Boot", null, "boot");

        assertEquals(1, filtered.size());
        assertEquals("Spring Boot", filtered.get(0).title());
        assertEquals(2L, filtered.get(0).moduleCount());
        assertEquals(4L, filtered.get(0).lessonCount());
    }

    @Test
    void getCourseDetailsThrowsWhenCourseNotPublishedOrMissing() {
        when(courseRepository.findByIdAndPublishedTrue(99L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> service.getCourseDetails(99L, null));
    }

    @Test
    void enrollInCourseThrowsConflictWhenAlreadyEnrolled() {
        User user = new User();
        user.setId(1L);
        Course java = course(1L, "Core Java", "Core Java", CourseDifficulty.BEGINNER, true);

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(courseRepository.findByIdAndPublishedTrue(1L)).thenReturn(Optional.of(java));
        when(enrollmentRepository.existsByUserIdAndCourseId(1L, 1L)).thenReturn(true);

        assertThrows(ConflictException.class, () -> service.enrollInCourse(1L, 1L));
    }

    @Test
    void toggleLessonCompletionUpdatesProgressAndSyncsEnrollment() {
        User user = new User();
        user.setId(1L);
        Course java = course(1L, "Core Java", "Core Java", CourseDifficulty.BEGINNER, true);
        CourseModule mod = module(10L, java, "OOPs", 1);
        Lesson l1 = lesson(101L, mod, "Constructors", 1);

        Enrollment enrollment = new Enrollment();
        enrollment.setUser(user);
        enrollment.setCourse(java);
        enrollment.setProgressPercent(0);

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(lessonRepository.findById(101L)).thenReturn(Optional.of(l1));
        when(lessonProgressRepository.findByUserIdAndLessonId(1L, 101L)).thenReturn(Optional.empty());
        when(lessonRepository.countByModuleCourseId(1L)).thenReturn(2L);
        when(lessonProgressRepository.countByUserIdAndCompletedTrueAndLessonModuleCourseId(1L, 1L)).thenReturn(1L);
        when(enrollmentRepository.findByUserIdAndCourseId(1L, 1L)).thenReturn(Optional.of(enrollment));

        LessonCompletionDto result = service.toggleLessonCompletion(1L, 101L);

        assertTrue(result.completed());
        assertEquals(50, result.courseProgressPercent());
        assertEquals(50, enrollment.getProgressPercent());
        verify(lessonProgressRepository).save(any(LessonProgress.class));
        verify(enrollmentRepository).save(enrollment);
    }

    @Test
    void getLessonDetailsResolvesPrevAndNextAcrossCourse() {
        Course java = course(1L, "Core Java", "Core Java", CourseDifficulty.BEGINNER, true);
        CourseModule mod = module(10L, java, "OOPs", 1);
        Lesson l1 = lesson(101L, mod, "Classes", 1);
        Lesson l2 = lesson(102L, mod, "Constructors", 2);
        l1.setKeyTakeaways("Point one\nPoint two");

        when(lessonRepository.findById(101L)).thenReturn(Optional.of(l1));
        when(lessonRepository.findByModuleCourseIdOrderByModuleOrderIndexAscOrderIndexAsc(1L))
                .thenReturn(List.of(l1, l2));
        when(lessonProgressRepository.findByUserIdAndLessonId(5L, 101L)).thenReturn(Optional.empty());

        LessonDetailsDto details = service.getLessonDetails(101L, 5L);

        assertNull(details.previousLessonId());
        assertEquals(102L, details.nextLessonId());
        assertEquals(List.of("Point one", "Point two"), details.keyTakeaways());
    }

    private static Course course(Long id, String title, String category, CourseDifficulty diff, boolean published) {
        Course c = new Course();
        c.setId(id);
        c.setTitle(title);
        c.setSlug(title.toLowerCase().replace(" ", "-"));
        c.setCategory(category);
        c.setTrackPhase("Phase 1");
        c.setDifficulty(diff);
        c.setPublished(published);
        return c;
    }

    private static CourseModule module(Long id, Course course, String title, int order) {
        CourseModule m = new CourseModule();
        m.setId(id);
        m.setCourse(course);
        m.setTitle(title);
        m.setOrderIndex(order);
        return m;
    }

    private static Lesson lesson(Long id, CourseModule mod, String title, int order) {
        Lesson l = new Lesson();
        l.setId(id);
        l.setModule(mod);
        l.setTitle(title);
        l.setContent("Detailed explanation");
        l.setOrderIndex(order);
        l.setDurationMinutes(15);
        return l;
    }
}
