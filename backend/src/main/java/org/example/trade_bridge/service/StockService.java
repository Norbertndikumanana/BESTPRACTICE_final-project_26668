package org.example.trade_bridge.service;

import lombok.RequiredArgsConstructor;
import org.example.trade_bridge.model.Stock;
import org.example.trade_bridge.model.User;
import org.example.trade_bridge.model.Product;
import org.example.trade_bridge.repository.StockRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class StockService {

    private final StockRepository stockRepository;

    @Transactional
    public void transferStock(User from, User to, Product product, int quantity) {
        // Deduct from sender
        Stock senderStock = stockRepository.findByOwnerIdAndProductId(from.getId(), product.getId())
                .orElseThrow(() -> new RuntimeException("Sender has no stock for this product"));

        if (senderStock.getQuantity() < quantity) {
            throw new RuntimeException("Insufficient stock quantity");
        }

        senderStock.setQuantity(senderStock.getQuantity() - quantity);
        stockRepository.save(senderStock);

        // Add to receiver
        Optional<Stock> receiverStockOpt = stockRepository.findByOwnerIdAndProductId(to.getId(), product.getId());
        Stock receiverStock;
        if (receiverStockOpt.isPresent()) {
            receiverStock = receiverStockOpt.get();
            receiverStock.setQuantity(receiverStock.getQuantity() + quantity);
        } else {
            receiverStock = Stock.builder()
                    .owner(to)
                    .product(product)
                    .quantity(quantity)
                    .build();
        }
        stockRepository.save(receiverStock);
    }
    
    @Transactional
    public void addInitialStock(User industry, Product product, int quantity) {
        Stock stock = stockRepository.findByOwnerIdAndProductId(industry.getId(), product.getId())
                .orElse(Stock.builder().owner(industry).product(product).quantity(0).build());
        
        stock.setQuantity(stock.getQuantity() + quantity);
        stockRepository.save(stock);
    }
}
