package com.devprep.service;

import com.devprep.dto.PlatformStatusResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Service;

import java.time.Instant;

/**
 * Service providing platform runtime status and configuration diagnostics.
 */
@Service
public class PlatformHealthService {

    private final Environment environment;
    private final String appName;
    private final String appVersion;

    public PlatformHealthService(
            Environment environment,
            @Value("${spring.application.name:devprep-backend}") String appName,
            @Value("${app.version:1.0.0}") String appVersion
    ) {
        this.environment = environment;
        this.appName = appName;
        this.appVersion = appVersion;
    }

    public PlatformStatusResponse getStatus() {
        String[] activeProfiles = environment.getActiveProfiles();
        String profile = activeProfiles.length > 0 ? String.join(",", activeProfiles) : "default";

        return new PlatformStatusResponse(
                appName,
                appVersion,
                "UP",
                System.getProperty("java.version"),
                profile,
                Instant.now()
        );
    }
}
