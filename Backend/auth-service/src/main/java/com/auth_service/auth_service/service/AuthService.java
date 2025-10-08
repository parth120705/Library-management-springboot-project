package com.auth_service.auth_service.service;

import com.auth_service.auth_service.model.Admin;
import com.auth_service.auth_service.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    public Admin register(String username, String password) {
        Optional<Admin> existing = adminRepository.findByUsername(username);
        if (existing.isPresent()) {
            throw new RuntimeException("Admin username already exists");
        }
        Admin admin = new Admin();
        admin.setUsername(username);
        admin.setPasswordHash(passwordEncoder.encode(password));
        return adminRepository.save(admin);
    }

    public String login(String username, String password) {
        Admin admin = adminRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));
        if (!passwordEncoder.matches(password, admin.getPasswordHash())) {
            throw new RuntimeException("Invalid credentials");
        }

        return UUID.randomUUID().toString();
    }
}
