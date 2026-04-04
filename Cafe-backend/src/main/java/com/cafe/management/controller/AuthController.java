package com.cafe.management.controller;

import com.cafe.management.dto.*;
import com.cafe.management.service.AuthService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")

public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    /* ================= SIGNUP ================= */

    @PostMapping("/signup")
    public ResponseEntity<String> signup(@RequestBody SignupRequest request) {
        authService.signup(request);
        return ResponseEntity.ok("Signup successful. Await admin approval.");
    }

    //======LOGIN=========//
    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(
            @RequestBody Map<String, String> body) {

        String email = body.get("email");
        String password = body.get("password");

        return ResponseEntity.ok(authService.login(email, password));
    }
    //reset password
    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(
            @RequestBody ResetPasswordRequestDTO request) {
            authService.resetPassword(request);
        return ResponseEntity.ok("Password Reset Successful");
    }

    @PutMapping("/change-password")
    public ResponseEntity<String> changePassword(
            @RequestBody ChangePasswordRequestDTO request
    ) {
        authService.changePassword(request);
        return ResponseEntity.ok("Password updated successfully");
    }
}