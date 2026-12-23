package com.devprep.service;

import com.devprep.dto.auth.AuthResponse;
import com.devprep.dto.auth.GoogleLoginRequest;
import com.devprep.dto.auth.LoginRequest;
import com.devprep.dto.auth.RegisterRequest;
import com.devprep.dto.auth.UserSummaryDto;
import com.devprep.entity.LoginLog;
import com.devprep.entity.User;
import com.devprep.entity.enums.Role;
import com.devprep.entity.enums.UserStatus;
import com.devprep.exception.ConflictException;
import com.devprep.exception.ResourceNotFoundException;
import com.devprep.exception.UnauthorizedException;
import com.devprep.repository.LoginLogRepository;
import com.devprep.repository.UserRepository;
import com.devprep.security.JwtService;
import com.devprep.security.UserPrincipal;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Locale;
import java.util.UUID;

/**
 * Handles student registration, BCrypt credential verification, Google OAuth verification, and JWT issuance.
 */
@Service
public class AuthService {

    private final UserRepository userRepository;
    private final LoginLogRepository loginLogRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final GoogleTokenVerifier googleTokenVerifier;

    public AuthService(
            UserRepository userRepository,
            LoginLogRepository loginLogRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService,
            GoogleTokenVerifier googleTokenVerifier
    ) {
        this.userRepository = userRepository;
        this.loginLogRepository = loginLogRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.googleTokenVerifier = googleTokenVerifier;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        return register(request, null, null);
    }

    @Transactional
    public AuthResponse register(RegisterRequest request, String ipAddress, String userAgent) {
        String normalizedEmail = normalizeEmail(request.email());
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new ConflictException("An account with this email already exists.");
        }

        User user = new User();
        user.setFullName(request.fullName().trim());
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        // Public registration always assigns STUDENT role; never trust client-supplied roles.
        user.setRole(Role.STUDENT);
        user.setStatus(UserStatus.ACTIVE);
        user.setTargetRole(hasText(request.targetRole()) ? request.targetRole().trim() : "Java Full Stack Developer");
        user.setExperienceLevel(hasText(request.experienceLevel()) ? request.experienceLevel().trim() : "Fresher");
        user.setAuthProvider("LOCAL");
        user.setLastLoginAt(Instant.now());

        User saved = userRepository.save(user);
        recordLoginLog(saved, "LOCAL", ipAddress, userAgent);
        UserPrincipal principal = new UserPrincipal(saved);
        String token = jwtService.generateToken(principal);
        return AuthResponse.bearer(token, jwtService.getExpirationMs(), UserSummaryDto.from(saved));
    }

    @Transactional
    public AuthResponse login(LoginRequest request) {
        return login(request, null, null);
    }

    @Transactional
    public AuthResponse login(LoginRequest request, String ipAddress, String userAgent) {
        String normalizedEmail = normalizeEmail(request.email());
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(normalizedEmail, request.password())
            );
            UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
            User user = userRepository.findById(principal.getId())
                    .orElseThrow(() -> new UnauthorizedException("Invalid email or password."));
            user.setLastLoginAt(Instant.now());
            User saved = userRepository.save(user);
            recordLoginLog(saved, "LOCAL", ipAddress, userAgent);
            String token = jwtService.generateToken(new UserPrincipal(saved));
            return AuthResponse.bearer(token, jwtService.getExpirationMs(), UserSummaryDto.from(saved));
        } catch (DisabledException ex) {
            throw new UnauthorizedException("Your account is inactive. Please contact support.");
        } catch (AuthenticationException ex) {
            throw new UnauthorizedException("Invalid email or password.");
        }
    }

    @Transactional
    public AuthResponse loginWithGoogle(GoogleLoginRequest request) {
        return loginWithGoogle(request, null, null);
    }

    @Transactional
    public AuthResponse loginWithGoogle(GoogleLoginRequest request, String ipAddress, String userAgent) {
        GoogleTokenVerifier.GoogleUserInfo googleUser = googleTokenVerifier.verify(request.idToken());
        String normalizedEmail = normalizeEmail(googleUser.email());

        User user = userRepository.findByEmailIgnoreCase(normalizedEmail)
                .map(existing -> {
                    if (existing.getStatus() != UserStatus.ACTIVE) {
                        throw new UnauthorizedException("Your account is inactive. Please contact support.");
                    }
                    if (!hasText(existing.getGoogleSubject())) {
                        existing.setGoogleSubject(googleUser.subject());
                    }
                    if (!hasText(existing.getFullName())) {
                        existing.setFullName(googleUser.fullName());
                    }
                    existing.setLastLoginAt(Instant.now());
                    return userRepository.save(existing);
                })
                .orElseGet(() -> {
                    User created = new User();
                    created.setFullName(googleUser.fullName());
                    created.setEmail(normalizedEmail);
                    // Random high-entropy password hash prevents password login until user sets a password
                    created.setPasswordHash(passwordEncoder.encode(UUID.randomUUID().toString()));
                    created.setRole(Role.STUDENT);
                    created.setStatus(UserStatus.ACTIVE);
                    created.setAuthProvider("GOOGLE");
                    created.setGoogleSubject(googleUser.subject());
                    created.setTargetRole("Java Full Stack Developer");
                    created.setExperienceLevel("Fresher");
                    created.setLastLoginAt(Instant.now());
                    return userRepository.save(created);
                });

        recordLoginLog(user, "GOOGLE", ipAddress, userAgent);
        UserPrincipal principal = new UserPrincipal(user);
        String token = jwtService.generateToken(principal);
        return AuthResponse.bearer(token, jwtService.getExpirationMs(), UserSummaryDto.from(user));
    }

    private void recordLoginLog(User user, String loginMethod, String ipAddress, String userAgent) {
        if (loginLogRepository == null) return;
        LoginLog entry = new LoginLog();
        entry.setUser(user);
        entry.setLoginMethod(loginMethod);
        entry.setStatus("SUCCESS");
        entry.setIpAddress(truncate(ipAddress, 64));
        entry.setUserAgent(truncate(userAgent, 255));
        entry.setLoggedInAt(user.getLastLoginAt() != null ? user.getLastLoginAt() : Instant.now());
        loginLogRepository.save(entry);
    }

    private static String truncate(String value, int maxLen) {
        if (value == null || value.isBlank()) return null;
        String trimmed = value.trim();
        return trimmed.length() > maxLen ? trimmed.substring(0, maxLen) : trimmed;
    }

    @Transactional(readOnly = true)
    public UserSummaryDto getCurrentUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User account not found."));
        return UserSummaryDto.from(user);
    }

    private static String normalizeEmail(String email) {
        return email == null ? "" : email.trim().toLowerCase(Locale.ROOT);
    }

    private static boolean hasText(String value) {
        return value != null && !value.isBlank();
    }
}
