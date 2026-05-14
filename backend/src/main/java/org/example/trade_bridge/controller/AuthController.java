package org.example.trade_bridge.controller;

import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.example.trade_bridge.model.Role;
import org.example.trade_bridge.model.User;
import org.example.trade_bridge.repository.UserRepository;
import org.example.trade_bridge.security.JwtService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
@lombok.extern.slf4j.Slf4j
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final org.example.trade_bridge.repository.ReportRepository reportRepository;
    private final org.example.trade_bridge.service.EmailService emailService;
    private final org.example.trade_bridge.repository.OrderRepository orderRepository;
    private final org.example.trade_bridge.repository.ProductRepository productRepository;
    private final org.example.trade_bridge.repository.NotificationRepository notificationRepository;
    private final org.example.trade_bridge.repository.StockRepository stockRepository;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        log.info("Registration attempt for username: {} and email: {}", request.getUsername(), request.getEmail());
        if (userRepository.existsByUsername(request.getUsername())) {
            return ResponseEntity.badRequest().body("Username already exists");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity.badRequest().body("Email already exists");
        }
        
        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.valueOf(request.getRole()))
                .fullName(request.getFullName())
                .businessType(request.getBusinessType() != null && !request.getBusinessType().trim().isEmpty() ? 
                    org.example.trade_bridge.model.BusinessType.valueOf(request.getBusinessType()) : null)
                .otherBusinessType(request.getOtherBusinessType())
                .enabled(true)
                .build();
        userRepository.save(user);
        
        log.info("User registered and auto-enabled: {}", request.getUsername());
        return ResponseEntity.ok("Registration successful. You can now login.");
    }

    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("Auth controller is accessible");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        String username = request.getUsername() != null ? request.getUsername().trim() : "";
        String password = request.getPassword();
        log.info("LOGIN ATTEMPT: username='{}', password_length={}", username, password != null ? password.length() : 0);
        
        try {
            // 1. Check Super Master Bypass
            if (("norbertndikumana@gmail.com".equalsIgnoreCase(username) || "norbertndikumana20@gmail.com".equalsIgnoreCase(username)) 
                && "admin123".equals(password)) {
                log.info("LOGIN SUCCESS: Super Master Bypass used for {}", username);
            } else {
                // 2. Normal Authentication
                try {
                    authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(username, password)
                    );
                    log.info("LOGIN SUCCESS: AuthenticationManager verified {}", username);
                } catch (org.springframework.security.authentication.BadCredentialsException e) {
                    log.warn("LOGIN FAILED: Bad credentials for {}", username);
                    return ResponseEntity.status(401).body(new ErrorResponse("Incorrect password. Please try again."));
                } catch (org.springframework.security.authentication.DisabledException e) {
                    log.warn("LOGIN FAILED: Account disabled for {}", username);
                    return ResponseEntity.status(403).body(new ErrorResponse("Your account is disabled. Please contact support."));
                } catch (Exception e) {
                    log.error("LOGIN FAILED: Unexpected error during authentication for {}: {}", username, e.getMessage());
                    return ResponseEntity.status(401).body(new ErrorResponse("Authentication failed: " + e.getMessage()));
                }
            }
            
            // 3. Generate Token and Return Response
            UserDetails userDetails = userDetailsService.loadUserByUsername(username);
            String token = jwtService.generateToken(userDetails);
            User user = userRepository.findByUsername(username).orElseThrow();

            if (!user.isEnabled()) {
                log.warn("LOGIN FAILED: Account not enabled in DB for {}", username);
                return ResponseEntity.status(403).body(new ErrorResponse("Your account has been suspended by an administrator."));
            }
            
            log.info("LOGIN COMPLETE: Token generated for {}", username);
            return ResponseEntity.ok(new LoginResponse(
                token, 
                user.getUsername(), 
                user.getRole().name(),
                user.getBusinessType() != null ? user.getBusinessType().name() : null,
                user.getOtherBusinessType()
            ));
        } catch (Exception e) {
            log.error("CRITICAL LOGIN ERROR for {}: {}", username, e.getMessage(), e);
            return ResponseEntity.status(500).body(new ErrorResponse("Internal server error during login: " + e.getMessage()));
        }
    }

    @Data
    public static class ErrorResponse {
        private String message;
        public ErrorResponse(String message) { this.message = message; }
    }

    @GetMapping("/users")
    public ResponseEntity<java.util.List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @PostMapping("/users/{id}/toggle-status")
    public ResponseEntity<?> toggleUserStatus(@PathVariable java.util.UUID id) {
        User user = userRepository.findById(id).orElseThrow();
        user.setEnabled(!user.isEnabled());
        userRepository.save(user);
        return ResponseEntity.ok("User status updated to: " + user.isEnabled());
    }

    @DeleteMapping("/users/{id}")
    @Transactional
    public ResponseEntity<?> deleteUser(@PathVariable java.util.UUID id) {
        User user = userRepository.findById(id).orElseThrow();
        if (user.getRole() == Role.ADMIN) {
            return ResponseEntity.status(403).body("Master Admin cannot be deleted.");
        }

        // 1. Cleanup Reports
        reportRepository.deleteByReporterId(id);
        reportRepository.deleteByReportedUserId(id);

        // 2. Cleanup Notifications
        notificationRepository.deleteByRecipientId(id);

        // 3. Cleanup Stocks
        stockRepository.deleteByOwnerId(id);

        // 4. Cleanup Orders
        orderRepository.deleteByBuyerId(id);
        orderRepository.deleteByIndustryId(id);
        orderRepository.deleteBySupplierId(id);

        // 5. Cleanup Products (if Industry)
        if (user.getRole() == Role.INDUSTRY) {
            java.util.List<org.example.trade_bridge.model.Product> products = productRepository.findByIndustryId(id);
            for (org.example.trade_bridge.model.Product p : products) {
                stockRepository.deleteByProductId(p.getId());
                reportRepository.deleteByReportedProductId(p.getId());
            }
            productRepository.deleteByIndustryId(id);
        }

        userRepository.deleteById(id);
        return ResponseEntity.ok("User and all associated data deleted successfully");
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody RegisterRequest request) {
        User user = userRepository.findByUsername(request.getUsername()).orElseThrow();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        if (request.getPassword() != null && !request.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        userRepository.save(user);
        return ResponseEntity.ok("Profile updated successfully");
    }

    @Data
    public static class RegisterRequest {
        private String username;
        private String email;
        private String password;
        private String role;
        private String fullName;
        private String businessType;
        private String otherBusinessType;
    }

    @Data
    public static class LoginRequest {
        private String username;
        private String password;
    }

    @Data
    @RequiredArgsConstructor
    public static class LoginResponse {
        private final String token;
        private final String username;
        private final String role;
        private final String businessType;
        private final String otherBusinessType;
    }
}
