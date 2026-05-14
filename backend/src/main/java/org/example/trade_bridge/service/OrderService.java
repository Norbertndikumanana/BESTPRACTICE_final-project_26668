package org.example.trade_bridge.service;

import lombok.RequiredArgsConstructor;
import org.example.trade_bridge.model.Order;
import org.example.trade_bridge.model.Product;
import org.example.trade_bridge.model.User;
import org.example.trade_bridge.repository.OrderRepository;
import org.example.trade_bridge.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final NotificationService notificationService;
    private final StockService stockService;
    private final UserRepository userRepository;

    public Order createOrder(Product product, User buyer, Integer quantity) {
        Order order = Order.builder()
                .product(product)
                .buyer(buyer)
                .industry(product.getIndustry())
                .quantity(quantity)
                .totalPrice(product.getUnitPrice() * quantity)
                .status(Order.OrderStatus.PENDING_INDUSTRY)
                .build();
        
        Order saved = orderRepository.save(order);
        
        // Notify Industry
        notificationService.sendNotification(
            order.getIndustry(), 
            String.format("New purchase request: %d units of %s from %s", quantity, product.getName(), buyer.getUsername()), 
            "ORDER_REQUEST"
        );
        
        return saved;
    }

    public Order confirmByIndustry(java.util.UUID orderId) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        order.setStatus(Order.OrderStatus.CONFIRMED_INDUSTRY);
        order.setConfirmedAt(java.time.LocalDateTime.now());
        
        // Notify Buyer
        notificationService.sendNotification(
            order.getBuyer(), 
            String.format("Industry confirmed your order for %s. Awaiting supplier assignment.", order.getProduct().getName()), 
            "ORDER_UPDATE"
        );
        
        return orderRepository.save(order);
    }

    public Order assignSupplier(java.util.UUID orderId, java.util.UUID supplierId) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        User supplier = userRepository.findById(supplierId).orElseThrow();
        
        order.setSupplier(supplier);
        order.setStatus(Order.OrderStatus.ASSIGNED_SUPPLIER);
        
        // Notify Supplier
        notificationService.sendNotification(
            supplier, 
            String.format("New delivery task: %d units of %s to be delivered to %s", order.getQuantity(), order.getProduct().getName(), order.getBuyer().getUsername()), 
            "ORDER_ASSIGNMENT"
        );
        
        return orderRepository.save(order);
    }

    public Order shipBySupplier(java.util.UUID orderId) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        order.setStatus(Order.OrderStatus.ON_THE_WAY);
        
        // Notify Buyer
        notificationService.sendNotification(
            order.getBuyer(), 
            String.format("Your order for %s is now on the way!", order.getProduct().getName()), 
            "ORDER_UPDATE"
        );
        
        return orderRepository.save(order);
    }

    @Transactional
    public Order completeOrder(java.util.UUID orderId) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        order.setStatus(Order.OrderStatus.COMPLETED);
        
        // Execute Stock Transfer
        stockService.transferStock(order.getIndustry(), order.getBuyer(), order.getProduct(), order.getQuantity());
        
        // Notify all parties
        notificationService.sendNotification(order.getBuyer(), "Order completed. Stock added to inventory.", "ORDER_COMPLETE");
        notificationService.sendNotification(order.getIndustry(), "Order delivered and confirmed by buyer.", "ORDER_COMPLETE");
        if (order.getSupplier() != null) {
            notificationService.sendNotification(order.getSupplier(), "Delivery confirmed by buyer. Task completed.", "ORDER_COMPLETE");
        }
        
        return orderRepository.save(order);
    }

    public List<Order> getBuyerOrders(java.util.UUID buyerId) { return orderRepository.findByBuyerId(buyerId); }
    public List<Order> getIndustryOrders(java.util.UUID industryId) { return orderRepository.findByIndustryId(industryId); }
    public List<Order> getSupplierOrders(java.util.UUID supplierId) { return orderRepository.findBySupplierId(supplierId); }
}
