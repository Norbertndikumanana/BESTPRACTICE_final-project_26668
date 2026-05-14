package org.example.trade_bridge.service;

import lombok.RequiredArgsConstructor;
import org.example.trade_bridge.model.Product;
import org.example.trade_bridge.repository.ProductRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final StockService stockService;

    public Product createProduct(Product product, int initialStock) {
        Product savedProduct = productRepository.save(product);
        if (initialStock > 0) {
            stockService.addInitialStock(product.getIndustry(), savedProduct, initialStock);
        }
        return savedProduct;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product getProductById(java.util.UUID id) {
        return productRepository.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));
    }
    public void deleteProduct(java.util.UUID id) {
        productRepository.deleteById(id);
    }
}
