package com.devprep.service;

import com.devprep.dto.admin.AdminInterviewQuestionRequest;
import com.devprep.dto.admin.AdminQuestionDto;
import com.devprep.dto.admin.AdminQuestionRequest;
import com.devprep.dto.admin.AdminQuizRequest;
import com.devprep.dto.interview.InterviewQuestionDto;
import com.devprep.dto.quiz.QuizSummaryDto;
import com.devprep.entity.Course;
import com.devprep.entity.InterviewQuestion;
import com.devprep.entity.Option;
import com.devprep.entity.Question;
import com.devprep.entity.Quiz;
import com.devprep.exception.BadRequestException;
import com.devprep.exception.ResourceNotFoundException;
import com.devprep.repository.CourseRepository;
import com.devprep.repository.InterviewQuestionRepository;
import com.devprep.repository.QuestionRepository;
import com.devprep.repository.QuizRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Admin CRUD operations for quizzes, MCQs/options, and interview questions.
 */
@Service
public class AdminAssessmentService {

    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;
    private final CourseRepository courseRepository;
    private final InterviewQuestionRepository interviewQuestionRepository;

    public AdminAssessmentService(
            QuizRepository quizRepository,
            QuestionRepository questionRepository,
            CourseRepository courseRepository,
            InterviewQuestionRepository interviewQuestionRepository
    ) {
        this.quizRepository = quizRepository;
        this.questionRepository = questionRepository;
        this.courseRepository = courseRepository;
        this.interviewQuestionRepository = interviewQuestionRepository;
    }

    @Transactional(readOnly = true)
    public List<QuizSummaryDto> listAllQuizzes() {
        return quizRepository.findAll().stream()
                .map(this::toQuizSummary)
                .toList();
    }

    @Transactional
    public QuizSummaryDto createQuiz(AdminQuizRequest request) {
        Course course = courseRepository.findById(request.courseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + request.courseId()));
        Quiz quiz = new Quiz();
        applyQuizFields(quiz, course, request);
        return toQuizSummary(quizRepository.save(quiz));
    }

    @Transactional
    public QuizSummaryDto updateQuiz(Long quizId, AdminQuizRequest request) {
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found with id: " + quizId));
        Course course = courseRepository.findById(request.courseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + request.courseId()));
        applyQuizFields(quiz, course, request);
        return toQuizSummary(quizRepository.save(quiz));
    }

    @Transactional
    public void deleteQuiz(Long quizId) {
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found with id: " + quizId));
        quizRepository.delete(quiz);
    }

    @Transactional(readOnly = true)
    public List<AdminQuestionDto> listQuizQuestions(Long quizId) {
        List<Question> list = quizId != null
                ? questionRepository.findByQuizIdOrderByOrderIndexAsc(quizId)
                : questionRepository.findAll();
        return list.stream().map(this::toAdminQuestionDto).toList();
    }

    @Transactional
    public AdminQuestionDto createQuestion(AdminQuestionRequest request) {
        validateSingleCorrectOption(request.options());
        Quiz quiz = quizRepository.findById(request.quizId())
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found with id: " + request.quizId()));

        Question question = new Question();
        applyQuestionFields(question, quiz, request);
        return toAdminQuestionDto(questionRepository.save(question));
    }

    @Transactional
    public AdminQuestionDto updateQuestion(Long questionId, AdminQuestionRequest request) {
        validateSingleCorrectOption(request.options());
        Question question = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found with id: " + questionId));
        Quiz quiz = quizRepository.findById(request.quizId())
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found with id: " + request.quizId()));

        applyQuestionFields(question, quiz, request);
        return toAdminQuestionDto(questionRepository.save(question));
    }

    @Transactional
    public void deleteQuestion(Long questionId) {
        Question question = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found with id: " + questionId));
        questionRepository.delete(question);
    }

    @Transactional
    public InterviewQuestionDto createInterviewQuestion(AdminInterviewQuestionRequest request) {
        InterviewQuestion iq = new InterviewQuestion();
        applyInterviewQuestionFields(iq, request);
        return toInterviewQuestionDto(interviewQuestionRepository.save(iq));
    }

    @Transactional
    public InterviewQuestionDto updateInterviewQuestion(Long id, AdminInterviewQuestionRequest request) {
        InterviewQuestion iq = interviewQuestionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Interview question not found with id: " + id));
        applyInterviewQuestionFields(iq, request);
        return toInterviewQuestionDto(interviewQuestionRepository.save(iq));
    }

    @Transactional
    public void deleteInterviewQuestion(Long id) {
        InterviewQuestion iq = interviewQuestionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Interview question not found with id: " + id));
        interviewQuestionRepository.delete(iq);
    }

    private void applyQuizFields(Quiz quiz, Course course, AdminQuizRequest req) {
        quiz.setCourse(course);
        quiz.setTitle(req.title().trim());
        quiz.setTopic(req.topic().trim());
        quiz.setDifficulty(req.difficulty());
        quiz.setDescription(req.description());
        quiz.setTimeLimitMinutes(req.timeLimitMinutes() != null ? req.timeLimitMinutes() : 10);
        quiz.setPassingScore(req.passingScore() != null ? req.passingScore() : 70);
        quiz.setActive(req.active() == null || req.active());
    }

    private void applyQuestionFields(Question question, Quiz quiz, AdminQuestionRequest req) {
        question.setQuiz(quiz);
        question.setQuestionText(req.questionText().trim());
        question.setCodeSnippet(req.codeSnippet());
        question.setExplanation(req.explanation().trim());
        question.setOrderIndex(req.orderIndex() != null ? req.orderIndex() : 1);

        question.getOptions().clear();
        for (AdminQuestionRequest.OptionRequest optReq : req.options()) {
            Option opt = new Option();
            opt.setQuestion(question);
            opt.setOptionText(optReq.optionText().trim());
            opt.setCorrect(optReq.correct());
            question.getOptions().add(opt);
        }
    }

    private void applyInterviewQuestionFields(InterviewQuestion iq, AdminInterviewQuestionRequest req) {
        iq.setTechnology(req.technology().trim());
        iq.setTopic(req.topic().trim());
        iq.setDifficulty(req.difficulty());
        iq.setQuestionText(req.questionText().trim());
        iq.setAnswerText(req.answerText().trim());
        iq.setCodeExample(req.codeExample());
    }

    private static void validateSingleCorrectOption(List<AdminQuestionRequest.OptionRequest> options) {
        long correctCount = options.stream().filter(AdminQuestionRequest.OptionRequest::correct).count();
        if (correctCount != 1) {
            throw new BadRequestException("Every MCQ question must specify exactly 1 correct option.");
        }
    }

    private QuizSummaryDto toQuizSummary(Quiz quiz) {
        return new QuizSummaryDto(
                quiz.getId(),
                quiz.getCourse().getId(),
                quiz.getTitle(),
                quiz.getTopic(),
                quiz.getDifficulty(),
                quiz.getDescription(),
                quiz.getTimeLimitMinutes(),
                quiz.getPassingScore(),
                questionRepository.countByQuizId(quiz.getId())
        );
    }

    private AdminQuestionDto toAdminQuestionDto(Question q) {
        List<AdminQuestionDto.AdminOptionDto> opts = q.getOptions().stream()
                .map(o -> new AdminQuestionDto.AdminOptionDto(o.getId(), o.getOptionText(), o.isCorrect()))
                .toList();
        return new AdminQuestionDto(
                q.getId(),
                q.getQuiz().getId(),
                q.getQuestionText(),
                q.getCodeSnippet(),
                q.getExplanation(),
                q.getOrderIndex(),
                opts
        );
    }

    private InterviewQuestionDto toInterviewQuestionDto(InterviewQuestion iq) {
        return new InterviewQuestionDto(
                iq.getId(),
                iq.getTechnology(),
                iq.getTopic(),
                iq.getDifficulty(),
                iq.getQuestionText(),
                iq.getAnswerText(),
                iq.getCodeExample(),
                false,
                null
        );
    }
}
