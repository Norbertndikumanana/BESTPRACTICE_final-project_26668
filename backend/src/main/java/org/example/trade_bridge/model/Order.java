package org.example.trade_bridge.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private java.util.UUID id;

    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @com.fasterxml.jackson.annotation.JsonIgnoreProperties({"stockInventory", "password"})
    @ManyToOne
    @JoinColumn(name = "buyer_id", nullable = false)
    private User buyer;

    @com.fasterxml.jackson.annotation.JsonIgnoreProperties({"stockInventory", "password"})
    @ManyToOne
    @JoinColumn(name = "industry_id", nullable = false)
    private User industry;

    @com.fasterxml.jackson.annotation.JsonIgnoreProperties({"stockInventory", "password"})
    @ManyToOne
    @JoinColumn(name = "supplier_id")
    private User supplier;

    private Integer quantity;
    private Double totalPrice;

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime confirmedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public enum OrderStatus {
        PENDING_INDUSTRY,      // Initial purchase request from buyer
        CONFIRMED_INDUSTRY,    // Industry confirmed, awaiting supplier assignment
        ASSIGNED_SUPPLIER,     // Supplier assigned, awaiting supplier pickup/shipment
        ON_THE_WAY,            // Supplier shipped
        DELIVERED,             // Product reached buyer, awaiting final receipt confirm
        COMPLETED,             // Buyer confirmed receipt, stock transferred
        CANCELLED
    }
}
