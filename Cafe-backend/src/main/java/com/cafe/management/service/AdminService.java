package com.cafe.management.service;

import com.cafe.management.dto.AdminDashboardStatsDTO;
import com.cafe.management.entity.User;
import com.cafe.management.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;

    public AdminService(UserRepository userRepository,
                        EmailService emailService,
                        PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.emailService = emailService;
        this.passwordEncoder = passwordEncoder;
    }

    // ================= DASHBOARD STATS =================
    public AdminDashboardStatsDTO getDashboardStats() {

        AdminDashboardStatsDTO dto = new AdminDashboardStatsDTO();

        long pending = userRepository.countByApprovedFalseAndRejectedFalse();
        long approved = userRepository.countByApprovedTrue();
        long rejected = userRepository.countByRejectedTrue();

        dto.setPendingUsers(pending);
        dto.setApprovedUsers(approved);
        dto.setRejectedUsers(rejected);
        dto.setTotalUsers(pending + approved + rejected);

        return dto;
    }

    // ================= APPROVE USER =================
    public void approveUser(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Generate temporary password
        String tempPassword = generateTempPassword();

        // Encrypt and save password
        user.setPassword(passwordEncoder.encode(tempPassword));
        user.setApproved(true);
        user.setRejected(false);

        userRepository.save(user);

        // Send email to user
        emailService.sendTempPassword(user.getEmail(), tempPassword);
    }

    // ================= REJECT USER =================
    public void rejectUser(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setRejected(true);
        user.setApproved(false);

        userRepository.save(user);
    }

    // ================= GET ALL USERS =================
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // ================= TEMP PASSWORD GENERATOR =================
    private String generateTempPassword() {
        return "TMP" + (int) (Math.random() * 100000);
    }
}