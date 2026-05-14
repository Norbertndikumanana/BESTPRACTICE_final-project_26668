package org.example.trade_bridge.controller;

import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.example.trade_bridge.model.Order;
import org.example.trade_bridge.model.User;
import org.example.trade_bridge.repository.ProductRepository;
import org.example.trade_bridge.repository.UserRepository;
import org.example.trade_bridge.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    @GetMapping
    public ResponseEntity<java.util.List<Order>> getMyOrders() {
        System.out.println("DEBUG: getMyOrders called");
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        System.out.println("DEBUG: username from context: " + username);
        User user = userRepository.findByUsername(username).orElseThrow();
        
        if (user.getRole().name().equals("BUYER")) {
            return ResponseEntity.ok(orderService.getBuyerOrders(user.getId()));
        } else if (user.getRole().name().equals("INDUSTRY")) {
            return ResponseEntity.ok(orderService.getIndustryOrders(user.getId()));
        } else {
            return ResponseEntity.ok(orderService.getSupplierOrders(user.getId()));
        }
    }

    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody CreateOrderRequest request) {
        System.out.println("DEBUG: createOrder called for product: " + request.getProductId());
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        System.out.println("DEBUG: username from context: " + username);
        User buyer = userRepository.findByUsername(username).orElseThrow();
        return ResponseEntity.ok(orderService.createOrder(
            productRepository.findById(request.getProductId()).orElseThrow(),
            buyer,
            request.getQuantity()
        ));
    }

    @PutMapping("/{id}/confirm")
    public ResponseEntity<Order> confirmOrder(@PathVariable java.util.UUID id) {
        return ResponseEntity.ok(orderService.confirmByIndustry(id));
    }

    @PutMapping("/{id}/assign")
    public ResponseEntity<Order> assignSupplier(@PathVariable java.util.UUID id, @RequestBody AssignSupplierRequest request) {
        return ResponseEntity.ok(orderService.assignSupplier(id, request.getSupplierId()));
    }

    @PutMapping("/{id}/ship")
    public ResponseEntity<Order> shipOrder(@PathVariable java.util.UUID id) {
        return ResponseEntity.ok(orderService.shipBySupplier(id));
    }

    @PutMapping("/{id}/complete")
    public ResponseEntity<Order> completeOrder(@PathVariable java.util.UUID id) {
        return ResponseEntity.ok(orderService.completeOrder(id));
    }

    @Data
    public static class CreateOrderRequest {
        private java.util.UUID productId;
        private Integer quantity;
    }

    @Data
    public static class AssignSupplierRequest {
        private java.util.UUID supplierId;
    }
}
