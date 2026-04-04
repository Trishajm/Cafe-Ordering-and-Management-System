package com.cafe.management.config;

import com.cafe.management.entity.Role;
import com.cafe.management.entity.User;
import com.cafe.management.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

@Configuration
public class AdminInitializer {

    @Bean
    CommandLineRunner initAdmin(UserRepository userRepository,
                                PasswordEncoder passwordEncoder) {

        return args -> {

            if (userRepository.existsByEmail("admin@gmail.com")) {
                System.out.println("ADMIN EXISTS — SKIPPING CREATION");
                return;
            }

            User admin = new User();
            admin.setEmail("admin@gmail.com");
            admin.setFirstName("System");
            admin.setLastName("Admin");
            admin.setPhone("9999999999");
            admin.setRole(Role.ADMIN);
            admin.setApproved(true);
            admin.setRejected(false);
            admin.setPasswordResetRequired(false);

            admin.setPassword(passwordEncoder.encode("Admin@123"));

            userRepository.save(admin);

            System.out.println("DEFAULT ADMIN CREATED");
            System.out.println("admin@gmail.com / Admin@123");
        };
    }
}