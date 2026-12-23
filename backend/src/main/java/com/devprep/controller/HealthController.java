package com.devprep.controller;

import com.devprep.common.ApiResponse;
import com.devprep.dto.PlatformStatusResponse;
import com.devprep.service.PlatformHealthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Public health & diagnostics controller. Delegates business logic to {@link PlatformHealthService}.
 */
@RestController
@RequestMapping("/api/public")
public class HealthController {

    private final PlatformHealthService healthService;

    public HealthController(PlatformHealthService healthService) {
        this.healthService = healthService;
    }

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<PlatformStatusResponse>> health() {
        return ResponseEntity.ok(ApiResponse.ok("DevPrep backend is running", healthService.getStatus()));
    }
}
