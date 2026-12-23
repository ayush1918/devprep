package com.devprep.repository;

import com.devprep.entity.LoginLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;

public interface LoginLogRepository extends JpaRepository<LoginLog, Long> {

    @Query("""
            SELECT COUNT(DISTINCT l.user.id)
            FROM LoginLog l
            WHERE l.loggedInAt >= :since
            """)
    long countDistinctActiveUsersSince(@Param("since") Instant since);

    @Query(
            value = """
                    SELECT l FROM LoginLog l
                    JOIN FETCH l.user u
                    WHERE (:method IS NULL OR UPPER(l.loginMethod) = UPPER(:method))
                      AND (:search IS NULL
                           OR LOWER(u.fullName) LIKE LOWER(CONCAT('%', :search, '%'))
                           OR LOWER(u.email) LIKE LOWER(CONCAT('%', :search, '%')))
                    ORDER BY l.loggedInAt DESC
                    """,
            countQuery = """
                    SELECT COUNT(l) FROM LoginLog l
                    JOIN l.user u
                    WHERE (:method IS NULL OR UPPER(l.loginMethod) = UPPER(:method))
                      AND (:search IS NULL
                           OR LOWER(u.fullName) LIKE LOWER(CONCAT('%', :search, '%'))
                           OR LOWER(u.email) LIKE LOWER(CONCAT('%', :search, '%')))
                    """
    )
    Page<LoginLog> searchLogs(
            @Param("method") String method,
            @Param("search") String search,
            Pageable pageable
    );
}
