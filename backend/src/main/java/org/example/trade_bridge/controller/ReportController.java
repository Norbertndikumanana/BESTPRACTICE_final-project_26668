package org.example.trade_bridge.controller;

import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.example.trade_bridge.model.*;
import org.example.trade_bridge.repository.*;
import org.example.trade_bridge.service.ReportService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;

    @PostMapping
    public ResponseEntity<Report> submitReport(@RequestBody ReportRequest request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User reporter = userRepository.findByUsername(username).orElseThrow();

        Report report = Report.builder()
                .reporter(reporter)
                .reason(request.getReason())
                .status(ReportStatus.PENDING)
                .build();

        if (request.getReportedUserId() != null) {
            report.setReportedUser(userRepository.findById(request.getReportedUserId()).orElse(null));
        }
        if (request.getReportedProductId() != null) {
            report.setReportedProduct(productRepository.findById(request.getReportedProductId()).orElse(null));
        }
        if (request.getReportedOrderId() != null) {
            report.setReportedOrder(orderRepository.findById(request.getReportedOrderId()).orElse(null));
        }

        return ResponseEntity.ok(reportService.createReport(report));
    }

    @GetMapping
    public ResponseEntity<List<Report>> getAllReports() {
        // Typically only for ADMIN role or INDUSTRY for their own reports?
        // ERD doesn't mention roles for reports, but let's just allow it for now.
        return ResponseEntity.ok(reportService.getAllReports());
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Report> updateStatus(@PathVariable UUID id, @RequestParam ReportStatus status) {
        return ResponseEntity.ok(reportService.updateReportStatus(id, status));
    }

    @Data
    public static class ReportRequest {
        private UUID reportedUserId;
        private UUID reportedProductId;
        private UUID reportedOrderId;
        private String reason;
    }
}
