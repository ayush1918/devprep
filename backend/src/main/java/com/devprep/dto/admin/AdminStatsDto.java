package com.devprep.dto.admin;

/**
 * Platform-wide aggregate metrics displayed on the Admin dashboard.
 */
public record AdminStatsDto(
        long totalUsers,
        long totalStudents,
        long activeStudents,
        long activeToday,
        long totalCourses,
        long totalModules,
        long totalLessons,
        long totalQuizzes,
        long totalQuestions,
        long totalQuizAttempts,
        double averageQuizScore,
        long totalInterviewQuestions,
        long totalEnrollments
) {
}
