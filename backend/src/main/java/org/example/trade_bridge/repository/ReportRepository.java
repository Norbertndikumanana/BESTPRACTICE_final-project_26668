package org.example.trade_bridge.repository;

import org.example.trade_bridge.model.Report;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface ReportRepository extends JpaRepository<Report, UUID> {
    void deleteByReporterId(UUID reporterId);
    void deleteByReportedUserId(UUID reportedUserId);
    void deleteByReportedProductId(UUID reportedProductId);
}
