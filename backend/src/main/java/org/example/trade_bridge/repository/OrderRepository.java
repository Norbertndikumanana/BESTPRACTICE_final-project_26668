package org.example.trade_bridge.repository;

import org.example.trade_bridge.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, java.util.UUID> {
    List<Order> findByBuyerId(java.util.UUID buyerId);
    List<Order> findByIndustryId(java.util.UUID industryId);
    List<Order> findBySupplierId(java.util.UUID supplierId);
    void deleteByBuyerId(java.util.UUID buyerId);
    void deleteByIndustryId(java.util.UUID industryId);
    void deleteBySupplierId(java.util.UUID supplierId);
}
