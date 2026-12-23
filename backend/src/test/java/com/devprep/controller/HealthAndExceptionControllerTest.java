package com.devprep.controller;

import com.devprep.dto.PlatformStatusResponse;
import com.devprep.exception.GlobalExceptionHandler;
import com.devprep.exception.ResourceNotFoundException;
import com.devprep.service.PlatformHealthService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@ExtendWith(MockitoExtension.class)
class HealthAndExceptionControllerTest {

    @Mock
    private PlatformHealthService healthService;

    private MockMvc mockMvc;

    @RestController
    static class TestProbeController {
        @GetMapping("/api/test/missing")
        public void missing() {
            throw new ResourceNotFoundException("Course 99 not found");
        }

        @PostMapping("/api/test/validate")
        public void validate(@Valid @RequestBody SampleRequest body) {
        }
    }

    record SampleRequest(@NotBlank(message = "title is required") String title) {
    }

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.standaloneSetup(
                        new HealthController(healthService),
                        new TestProbeController()
                )
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();
    }

    @Test
    void healthEndpointReturnsUniformApiResponse() throws Exception {
        when(healthService.getStatus()).thenReturn(
                new PlatformStatusResponse("devprep-backend", "1.0.0", "UP", "25", "dev", Instant.now())
        );

        mockMvc.perform(get("/api/public/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.status").value("UP"))
                .andExpect(jsonPath("$.data.application").value("devprep-backend"));
    }

    @Test
    void resourceNotFoundMapsTo404ApiError() throws Exception {
        mockMvc.perform(get("/api/test/missing"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.error").value("Not Found"))
                .andExpect(jsonPath("$.message").value("Course 99 not found"));
    }

    @Test
    void validationFailureMapsTo400WithFieldErrors() throws Exception {
        mockMvc.perform(post("/api/test/validate")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.error").value("Validation Failed"))
                .andExpect(jsonPath("$.fieldErrors.title").value("title is required"));
    }
}
