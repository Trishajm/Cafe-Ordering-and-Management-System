package com.cafe.management.controller;

import com.cafe.management.dto.UserResponseDTO;
import com.cafe.management.entity.User;
import com.cafe.management.repository.UserRepository;
import com.cafe.management.service.AdminService;
import com.cafe.management.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.cafe.management.dto.AdminDashboardStatsDTO;

import java.util.List;

@RestController
@RequestMapping("/api/admin")

public class AdminController {

    private final AdminService adminService;

    private final AuthService authService;

    @Autowired
    private UserRepository userRepository;



    public AdminController(AuthService authService,AdminService adminService) {
        this.authService = authService;
        this.adminService=adminService;
    }

    /**
     * 1️⃣ Get all users pending admin approval
     */
    @GetMapping("/pending-users")
    public ResponseEntity<List<UserResponseDTO>> getPendingUsers() {
        List<UserResponseDTO> users = authService.getPendingUsers();
        return ResponseEntity.ok(users);
    }

    /**
     * 2️⃣ Approve a user
     * - Marks user as approved
     * - Generates temp password
     * - Sends temp password to email
     */
    @PutMapping("/users/{id}/approve")
    public ResponseEntity<String> approveUser(@PathVariable Long id) {
        adminService.approveUser(id);
        return ResponseEntity.ok("User approved successfully");
    }

    //reject user
    @PutMapping("/users/{id}/reject")
    public ResponseEntity<String> rejectUser(@PathVariable Long id) {
        adminService.rejectUser(id);
        return ResponseEntity.ok("User rejected successfully");
    }

//    @PutMapping("/reset-temp-password/{userId}")
//    public ResponseEntity<String> resetTempPassword(@PathVariable Long userId) {
//        authService.regenerateTempPassword(userId);
//        return ResponseEntity.ok("New temporary password generated and sent");
//    }

    /**
     * 4️⃣ Admin Dashboard Stats
     */
    @GetMapping("/dashboard-stats")
    public ResponseEntity<AdminDashboardStatsDTO> getDashboardStats() {
        AdminDashboardStatsDTO stats = authService.getDashboardStats();
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
}