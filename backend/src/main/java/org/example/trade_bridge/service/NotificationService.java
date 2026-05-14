package org.example.trade_bridge.service;

import lombok.RequiredArgsConstructor;
import org.example.trade_bridge.model.Notification;
import org.example.trade_bridge.model.User;
import org.example.trade_bridge.repository.NotificationRepository;
import org.example.trade_bridge.model.Stock;
import org.example.trade_bridge.repository.StockRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final StockRepository stockRepository;

    @Scheduled(cron = "0 0 0 * * *") // Every midnight
    public void checkExpiringProducts() {
        List<Stock> allStock = stockRepository.findAll();
        LocalDate today = LocalDate.now();

        for (Stock stock : allStock) {
            if (stock.getProduct() != null && stock.getProduct().getExpiryDate() != null) {
                long daysToExpiry = ChronoUnit.DAYS.between(today, stock.getProduct().getExpiryDate());
                if (daysToExpiry <= 3 && daysToExpiry >= 0) {
                    String message = String.format("Product '%s' is expiring in %d days!", stock.getProduct().getName(), daysToExpiry);
                    sendNotification(stock.getOwner(), message, "EXPIRY_WARNING");
                }
            }
        }
    }

    public void sendNotification(User user, String message, String type) {
        if (user == null) return;
        Notification notification = Notification.builder()
                .recipient(user)
                .message(message)
                .type(type)
                .build();
        notificationRepository.save(notification);
    }

    public List<Notification> findUserNotifications(UUID userId) {
        return notificationRepository.findByRecipientIdOrderByCreatedAtDesc(userId);
    }

    public void markAsRead(UUID notificationId) {
        notificationRepository.findById(notificationId).ifPresent(n -> {
            n.setRead(true);
            notificationRepository.save(n);
        });
    }
}
