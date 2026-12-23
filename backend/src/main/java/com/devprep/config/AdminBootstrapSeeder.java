package com.devprep.config;

import com.devprep.entity.User;
import com.devprep.entity.enums.Role;
import com.devprep.entity.enums.UserStatus;
import com.devprep.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

/**
 * Optionally creates or promotes an ADMIN account when credentials are provided via environment variables.
 * Does nothing when DEVPREP_ADMIN_EMAIL and DEVPREP_ADMIN_PASSWORD are not configured.
 */
@Component
@Profile("!test")
public class AdminBootstrapSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminBootstrapSeeder.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final String adminEmail;
    private final String adminPassword;
    private final String adminName;

    public AdminBootstrapSeeder(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            @Value("${DEVPREP_ADMIN_EMAIL:}") String adminEmail,
            @Value("${DEVPREP_ADMIN_PASSWORD:}") String adminPassword,
            @Value("${DEVPREP_ADMIN_NAME:DevPrep Administrator}") String adminName
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
        this.adminName = adminName;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (adminEmail == null || adminEmail.isBlank() || adminPassword == null || adminPassword.isBlank()) {
            return;
        }
        String normalized = adminEmail.trim().toLowerCase(Locale.ROOT);
        if (userRepository.existsByEmailIgnoreCase(normalized)) {
            return;
        }

        User admin = new User();
        admin.setFullName((adminName == null || adminName.isBlank()) ? "DevPrep Administrator" : adminName.trim());
        admin.setEmail(normalized);
        admin.setPasswordHash(passwordEncoder.encode(adminPassword));
        admin.setRole(Role.ADMIN);
        admin.setStatus(UserStatus.ACTIVE);
        admin.setAuthProvider("LOCAL");
        admin.setTargetRole("Platform Administrator");
        userRepository.save(admin);
        log.info("Provisioned environment-configured ADMIN account: {}", normalized);
    }
}
