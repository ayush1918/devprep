package com.devprep.service;

import com.devprep.dto.PlatformStatusResponse;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.core.env.Environment;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PlatformHealthServiceTest {

    @Mock
    private Environment environment;

    @Test
    void getStatusReturnsActiveProfileAndUpState() {
        when(environment.getActiveProfiles()).thenReturn(new String[]{"dev"});
        PlatformHealthService service = new PlatformHealthService(environment, "devprep-backend", "1.0.0");

        PlatformStatusResponse status = service.getStatus();

        assertEquals("devprep-backend", status.application());
        assertEquals("1.0.0", status.version());
        assertEquals("UP", status.status());
        assertEquals("dev", status.activeProfile());
        assertNotNull(status.timestamp());
    }
}
