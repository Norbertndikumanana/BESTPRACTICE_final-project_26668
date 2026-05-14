package org.example.trade_bridge.repository;

import org.example.trade_bridge.model.Stock;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface StockRepository extends JpaRepository<Stock, java.util.UUID> {
    List<Stock> findByOwnerId(java.util.UUID ownerId);
    Optional<Stock> findByOwnerIdAndProductId(java.util.UUID ownerId, java.util.UUID productId);
    void deleteByOwnerId(java.util.UUID ownerId);
    void deleteByProductId(java.util.UUID productId);
}
