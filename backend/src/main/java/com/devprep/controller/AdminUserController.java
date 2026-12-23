package com.devprep.controller;

import com.devprep.common.ApiResponse;
import com.devprep.common.PageResponse;
import com.devprep.dto.admin.AdminStatsDto;
import com.devprep.dto.admin.LoginLogDto;
import com.devprep.dto.admin.UpdateUserStatusRequest;
import com.devprep.dto.auth.UserSummaryDto;
import com.devprep.entity.enums.Role;
import com.devprep.entity.enums.UserStatus;
import com.devprep.security.UserPrincipal;
import com.devprep.service.AdminUserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * Role-protected admin endpoints for platform statistics and student account management.
 */
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminUserController {

    private final AdminUserService adminUserService;

    public AdminUserController(AdminUserService adminUserService) {
        this.adminUserService = adminUserService;
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<AdminStatsDto>> stats() {
        return ResponseEntity.ok(ApiResponse.ok(adminUserService.getPlatformStats()));
    }

    @GetMapping("/users")
    public ResponseEntity<ApiResponse<PageResponse<UserSummaryDto>>> listUsers(
            @RequestParam(required = false) Role role,
            @RequestParam(required = false) UserStatus status,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                adminUserService.listUsers(role, status, search, page, size)
        ));
    }

    @GetMapping("/login-logs")
    public ResponseEntity<ApiResponse<PageResponse<LoginLogDto>>> listLoginLogs(
            @RequestParam(required = false) String method,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                adminUserService.listLoginLogs(method, search, page, size)
        ));
    }

    @PatchMapping("/users/{userId}")
    public ResponseEntity<ApiResponse<UserSummaryDto>> updateUserStatus(
            @PathVariable Long userId,
            @Valid @RequestBody UpdateUserStatusRequest request,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        return ResponseEntity.ok(ApiResponse.ok(
                "User status updated",
                adminUserService.updateUserStatus(userId, principal.getId(), request)
        ));
    }
}
