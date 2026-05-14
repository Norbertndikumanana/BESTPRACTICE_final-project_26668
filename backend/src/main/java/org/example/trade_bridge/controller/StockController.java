package org.example.trade_bridge.controller;

import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.example.trade_bridge.model.Product;
import org.example.trade_bridge.model.Stock;
import org.example.trade_bridge.model.User;
import org.example.trade_bridge.repository.ProductRepository;
import org.example.trade_bridge.repository.StockRepository;
import org.example.trade_bridge.repository.UserRepository;
import org.example.trade_bridge.service.NotificationService;
import org.example.trade_bridge.service.StockService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/stock")
@RequiredArgsConstructor
public class StockController {

    private final StockService stockService;
    private final NotificationService notificationService;
    private final StockRepository stockRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    @GetMapping
    public ResponseEntity<List<Stock>> getMyStock() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username).orElseThrow();
        return ResponseEntity.ok(stockRepository.findByOwnerId(user.getId()));
    }

    @PostMapping("/purchase")
    public ResponseEntity<?> purchaseProduct(@RequestBody PurchaseRequest request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User buyer = userRepository.findByUsername(username).orElseThrow();
        Product product = productRepository.findById(request.getProductId()).orElseThrow(() -> new RuntimeException("Product not found"));
        User seller = product.getIndustry(); // In this version, industry is the seller

        stockService.transferStock(seller, buyer, product, request.getQuantity());
        
        // Notify the seller
        notificationService.sendNotification(
            seller, 
            String.format("User %s purchased %d units of %s", buyer.getUsername(), request.getQuantity(), product.getName()), 
            "PURCHASE_ALERT"
        );

        return ResponseEntity.ok("Purchase successful");
    }

    @Data
    public static class PurchaseRequest {
        private java.util.UUID productId;
        private Integer quantity;
    }

    @Data
    public static class TransferRequest {
        private java.util.UUID receiverId;
        private java.util.UUID productId;
        private Integer quantity;
    }
}
