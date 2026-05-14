package org.example.trade_bridge.repository;

import org.example.trade_bridge.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, java.util.UUID> {
    List<Product> findByIndustryId(java.util.UUID industryId);
    void deleteByIndustryId(java.util.UUID industryId);
}
