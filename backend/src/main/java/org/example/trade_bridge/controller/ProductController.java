package org.example.trade_bridge.controller;

import lombok.RequiredArgsConstructor;
import org.example.trade_bridge.model.Product;
import org.example.trade_bridge.model.User;
import org.example.trade_bridge.repository.UserRepository;
import org.example.trade_bridge.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import org.springframework.web.multipart.MultipartFile;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;
    private final UserRepository userRepository;

    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<Product> createProduct(
            @RequestPart("product") String productJson,
            @RequestPart("image") MultipartFile image) throws IOException {
        
        ObjectMapper mapper = new ObjectMapper();
        mapper.registerModule(new com.fasterxml.jackson.datatype.jsr310.JavaTimeModule());
        ProductRequest request = mapper.readValue(productJson, ProductRequest.class);

        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User industry = userRepository.findByUsername(username).orElseThrow();
        
        // Handle Image Upload
        String fileName = UUID.randomUUID().toString() + "_" + image.getOriginalFilename();
        Path uploadPath = Paths.get("./uploads");
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }
        
        Path filePath = uploadPath.resolve(fileName);
        Files.copy(image.getInputStream(), filePath);
        
        String imageUrl = "http://localhost:8080/uploads/" + fileName;

        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .unitPrice(request.getUnitPrice())
                .imageUrl(imageUrl)
                .manufacturingDate(request.getManufacturingDate())
                .expiryDate(request.getExpiryDate())
                .industry(industry)
                .build();
        
        System.out.println("Creating product: " + product.getName() + " with initial stock: " + request.getInitialStock());
        Product saved = productService.createProduct(product, request.getInitialStock());
        System.out.println("Product saved with ID: " + saved.getId());
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable java.util.UUID id) {
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }

    @lombok.Data
    public static class ProductRequest {
        private String name;
        private String description;
        private Double unitPrice;
        private String imageUrl;
        private java.time.LocalDate manufacturingDate;
        private java.time.LocalDate expiryDate;
        private int initialStock;
    }
}
