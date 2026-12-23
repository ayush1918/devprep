package com.devprep.service;

import com.devprep.dto.auth.AuthResponse;
import com.devprep.dto.auth.GoogleLoginRequest;
import com.devprep.dto.auth.LoginRequest;
import com.devprep.dto.auth.RegisterRequest;
import com.devprep.entity.LoginLog;
import com.devprep.entity.User;
import com.devprep.entity.enums.Role;
import com.devprep.entity.enums.UserStatus;
import com.devprep.exception.ConflictException;
import com.devprep.exception.UnauthorizedException;
import com.devprep.repository.LoginLogRepository;
import com.devprep.repository.UserRepository;
import com.devprep.security.JwtService;
import com.devprep.security.UserPrincipal;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private LoginLogRepository loginLogRepository;
    @Mock private PasswordEncoder passwordEncoder;
    @Mock private AuthenticationManager authenticationManager;
    @Mock private JwtService jwtService;
    @Mock private GoogleTokenVerifier googleTokenVerifier;

    @InjectMocks
    private AuthService authService;

    @Test
    void registerAssignsStudentRoleHashesPasswordAndIssuesJwt() {
        RegisterRequest request = new RegisterRequest(
                "Aarav Sharma",
                "Aarav.Sharma@DevPrep.io",
                "Secret@123",
                "Java Backend Engineer",
                "Fresher"
        );

        when(userRepository.existsByEmailIgnoreCase("aarav.sharma@devprep.io")).thenReturn(false);
        when(passwordEncoder.encode("Secret@123")).thenReturn("$2a$10$hashedPassword");
        when(userRepository.save(any(User.class))).thenAnswer(inv -> {
            User u = inv.getArgument(0);
            u.setId(10L);
            return u;
        });
        when(jwtService.generateToken(any(UserPrincipal.class))).thenReturn("jwt-token-123");
        when(jwtService.getExpirationMs()).thenReturn(3600000L);

        AuthResponse response = authService.register(request);

        ArgumentCaptor<User> captor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(captor.capture());
        User persisted = captor.getValue();

        assertEquals("aarav.sharma@devprep.io", persisted.getEmail());
        assertEquals("$2a$10$hashedPassword", persisted.getPasswordHash());
        assertEquals(Role.STUDENT, persisted.getRole());
        assertEquals(UserStatus.ACTIVE, persisted.getStatus());

        assertEquals("jwt-token-123", response.accessToken());
        assertEquals("Bearer", response.tokenType());
        assertEquals(Role.STUDENT, response.user().role());
        assertEquals(10L, response.user().id());
        verify(loginLogRepository).save(any(LoginLog.class));
    }

    @Test
    void registerThrowsConflictWhenEmailExists() {
        RegisterRequest request = new RegisterRequest("Aarav", "aarav@devprep.io", "Secret@123", null, null);
        when(userRepository.existsByEmailIgnoreCase("aarav@devprep.io")).thenReturn(true);

        assertThrows(ConflictException.class, () -> authService.register(request));
    }

    @Test
    void loginReturnsJwtForValidCredentials() {
        User user = new User();
        user.setId(7L);
        user.setFullName("Priya Nair");
        user.setEmail("priya@devprep.io");
        user.setPasswordHash("$2a$10$encoded");
        user.setRole(Role.STUDENT);
        user.setStatus(UserStatus.ACTIVE);

        UserPrincipal principal = new UserPrincipal(user);
        Authentication auth = new UsernamePasswordAuthenticationToken(principal, null, principal.getAuthorities());

        when(authenticationManager.authenticate(any())).thenReturn(auth);
        when(userRepository.findById(7L)).thenReturn(Optional.of(user));
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));
        when(jwtService.generateToken(any(UserPrincipal.class))).thenReturn("signed.jwt.value");
        when(jwtService.getExpirationMs()).thenReturn(86400000L);

        AuthResponse response = authService.login(new LoginRequest("priya@devprep.io", "Pass@123"));

        assertNotNull(response);
        assertEquals("signed.jwt.value", response.accessToken());
        assertEquals("priya@devprep.io", response.user().email());
        assertNotNull(response.user().lastLoginAt());
        verify(loginLogRepository).save(any(LoginLog.class));
    }

    @Test
    void loginWithGoogleCreatesStudentOnFirstSignIn() {
        when(googleTokenVerifier.verify("valid-google-token")).thenReturn(
                new GoogleTokenVerifier.GoogleUserInfo("google-sub-123", "neha@gmail.com", "Neha Verma")
        );
        when(userRepository.findByEmailIgnoreCase("neha@gmail.com")).thenReturn(Optional.empty());
        when(passwordEncoder.encode(any())).thenReturn("$2a$10$randomPlaceholder");
        when(userRepository.save(any(User.class))).thenAnswer(inv -> {
            User u = inv.getArgument(0);
            u.setId(42L);
            return u;
        });
        when(jwtService.generateToken(any(UserPrincipal.class))).thenReturn("google-devprep-jwt");
        when(jwtService.getExpirationMs()).thenReturn(86400000L);

        AuthResponse response = authService.loginWithGoogle(new GoogleLoginRequest("valid-google-token"));

        assertEquals("google-devprep-jwt", response.accessToken());
        assertEquals(Role.STUDENT, response.user().role());
        assertEquals("GOOGLE", response.user().authProvider());
        assertEquals("neha@gmail.com", response.user().email());
        verify(loginLogRepository).save(any(LoginLog.class));
    }

    @Test
    void loginThrowsUnauthorizedOnBadCredentials() {
        when(authenticationManager.authenticate(any())).thenThrow(new BadCredentialsException("Bad credentials"));

        assertThrows(
                UnauthorizedException.class,
                () -> authService.login(new LoginRequest("user@devprep.io", "wrong"))
        );
    }
}
