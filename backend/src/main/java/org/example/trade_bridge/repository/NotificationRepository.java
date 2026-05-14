package org.example.trade_bridge.repository;

import org.example.trade_bridge.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, java.util.UUID> {
    List<Notification> findByRecipientIdOrderByCreatedAtDesc(java.util.UUID recipientId);
    List<Notification> findByRecipientIdAndIsReadFalse(java.util.UUID recipientId);
    void deleteByRecipientId(java.util.UUID recipientId);
}
