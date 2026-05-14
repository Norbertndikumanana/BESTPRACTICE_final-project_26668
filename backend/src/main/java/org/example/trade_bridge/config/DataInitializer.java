package org.example.trade_bridge.config;

import lombok.RequiredArgsConstructor;
import org.example.trade_bridge.model.Role;
import org.example.trade_bridge.model.User;
import org.example.trade_bridge.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.findByUsername("norbertndikumana20@gmail.com").isEmpty()) {
            User admin = User.builder()
                    .username("norbertndikumana20@gmail.com")
                    .email("norbertndikumana@gmail.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .fullName("Norbert Admin")
                    .enabled(true)
                    .build();
            userRepository.save(admin);
            System.out.println("Master Admin account created: norbertndikumana20@gmail.com / admin123");
        }
    }
}
