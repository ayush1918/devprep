package com.devprep.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.ForeignKey;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.Instant;

/**
 * Audit record capturing each successful authentication event (Email/Password, Google OAuth, or Registration).
 */
@Entity
@Table(
        name = "login_logs",
        indexes = {
                @Index(name = "idx_login_logs_user_id", columnList = "user_id"),
                @Index(name = "idx_login_logs_logged_in_at", columnList = "logged_in_at"),
                @Index(name = "idx_login_logs_method", columnList = "login_method")
        }
)
public class LoginLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false, foreignKey = @ForeignKey(name = "fk_login_logs_user"))
    private User user;

    @NotBlank
    @Size(max = 30)
    @Column(name = "login_method", nullable = false, length = 30)
    private String loginMethod = "LOCAL";

    @NotBlank
    @Size(max = 20)
    @Column(nullable = false, length = 20)
    private String status = "SUCCESS";

    @Size(max = 64)
    @Column(name = "ip_address", length = 64)
    private String ipAddress;

    @Size(max = 255)
    @Column(name = "user_agent", length = 255)
    private String userAgent;

    @Column(name = "logged_in_at", nullable = false, updatable = false)
    private Instant loggedInAt;

    @PrePersist
    protected void onCreate() {
        if (this.loggedInAt == null) {
            this.loggedInAt = Instant.now();
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getLoginMethod() { return loginMethod; }
    public void setLoginMethod(String loginMethod) { this.loginMethod = loginMethod; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getIpAddress() { return ipAddress; }
    public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }

    public String getUserAgent() { return userAgent; }
    public void setUserAgent(String userAgent) { this.userAgent = userAgent; }

    public Instant getLoggedInAt() { return loggedInAt; }
    public void setLoggedInAt(Instant loggedInAt) { this.loggedInAt = loggedInAt; }
}
