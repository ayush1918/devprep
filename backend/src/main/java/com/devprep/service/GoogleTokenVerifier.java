package com.devprep.service;

import com.devprep.exception.BadRequestException;
import com.devprep.exception.UnauthorizedException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.Locale;

/**
 * Verifies Google Identity Services ID tokens via Google's official tokeninfo endpoint
 * and checks audience, issuer, email verification, and expiration claims.
 */
@Service
public class GoogleTokenVerifier {

    private static final String TOKEN_INFO_URL = "https://oauth2.googleapis.com/tokeninfo?id_token=";

    private final String clientId;
    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;

    public record GoogleUserInfo(
            String subject,
            String email,
            String fullName
    ) {
    }

    public GoogleTokenVerifier(
            @Value("${app.google.client-id:}") String clientId,
            ObjectMapper objectMapper
    ) {
        this.clientId = clientId;
        this.objectMapper = objectMapper;
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(8))
                .build();
    }

    public GoogleUserInfo verify(String idToken) {
        if (clientId == null || clientId.isBlank()) {
            throw new BadRequestException("Google Sign-In is not configured on the server (missing GOOGLE_CLIENT_ID).");
        }
        if (idToken == null || idToken.isBlank()) {
            throw new BadRequestException("Google ID token is required.");
        }

        try {
            String encoded = URLEncoder.encode(idToken.trim(), StandardCharsets.UTF_8);
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(TOKEN_INFO_URL + encoded))
                    .timeout(Duration.ofSeconds(10))
                    .GET()
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() != 200) {
                throw new UnauthorizedException("Invalid or expired Google ID token.");
            }

            JsonNode claims = objectMapper.readTree(response.body());
            String aud = claims.path("aud").asText("");
            String iss = claims.path("iss").asText("");
            String email = claims.path("email").asText("").trim().toLowerCase(Locale.ROOT);
            boolean emailVerified = "true".equalsIgnoreCase(claims.path("email_verified").asText("false"));
            long expEpoch = claims.path("exp").asLong(0L);
            String subject = claims.path("sub").asText("");
            String name = claims.path("name").asText("");

            if (!clientId.equals(aud)) {
                throw new UnauthorizedException("Google token audience mismatch.");
            }
            if (!"accounts.google.com".equals(iss) && !"https://accounts.google.com".equals(iss)) {
                throw new UnauthorizedException("Invalid Google token issuer.");
            }
            if (!emailVerified || email.isBlank() || subject.isBlank()) {
                throw new UnauthorizedException("Verified Google email account is required.");
            }
            if (expEpoch <= Instant.now().getEpochSecond()) {
                throw new UnauthorizedException("Google token has expired.");
            }

            String resolvedName = name.isBlank() ? email.split("@")[0] : name.trim();
            return new GoogleUserInfo(subject, email, resolvedName);
        } catch (UnauthorizedException | BadRequestException ex) {
            throw ex;
        } catch (InterruptedException ex) {
            Thread.currentThread().interrupt();
            throw new UnauthorizedException("Google token verification was interrupted.");
        } catch (IOException ex) {
            throw new UnauthorizedException("Unable to verify Google token at this time.");
        }
    }
}
