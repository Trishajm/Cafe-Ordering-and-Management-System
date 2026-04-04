package com.cafe.management.controller;

import com.cafe.management.entity.Cafe;
import com.cafe.management.entity.User;
import com.cafe.management.repository.CafeRepository;
import com.cafe.management.repository.UserRepository;
import com.cafe.management.service.CafeService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import java.nio.file.*;
import java.io.IOException;

import java.util.List;

@RestController
@RequestMapping("/api/owner/cafes")
@CrossOrigin(origins = "http://localhost:3000")
public class CafeController {

    @Autowired
    private CafeService cafeService;

    private final CafeRepository cafeRepository;
    public CafeController(CafeRepository cafeRepository)
    {
        this.cafeRepository=cafeRepository;
    }

    @Autowired
    private UserRepository userRepository;

    // ===============================
    // ✅ REGISTER CAFE (OWNER ONLY)
    // ===============================
    @PostMapping
    public ResponseEntity<?> registerCafe(
            @RequestBody Cafe cafe,
            @AuthenticationPrincipal UserDetails userDetails
    ) {

        if (userDetails == null) {
            return ResponseEntity.status(401).body("Unauthorized");
        }

        // Get logged-in owner
        User owner = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        // VERY IMPORTANT 🔥
        cafe.setOwner(owner);


            Cafe savedCafe = cafeService.saveCafe(cafe);
            return ResponseEntity.ok(savedCafe);


    }


    // =========================================
    // ✅ GET CAFES OF LOGGED-IN OWNER
    // =========================================
    @GetMapping
    public ResponseEntity<?> getLoggedInOwnerCafes(
            @AuthenticationPrincipal UserDetails userDetails
    ) {

        if (userDetails == null) {
            return ResponseEntity.status(401).body("Unauthorized");
        }

        User owner = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("Owner not found"));

        List<Cafe> cafes = cafeService.getCafesByOwner(owner.getId());

        return ResponseEntity.ok(cafes);
    }


    // =========================================
    // ✅ OPTIONAL: GET CAFES BY OWNER ID
    // =========================================
    @GetMapping("/{ownerId}")
    public ResponseEntity<?> getCafesByOwnerId(@PathVariable Long ownerId) {

        List<Cafe> cafes = cafeService.getCafesByOwner(ownerId);

        return ResponseEntity.ok(cafes);
    }

    @PostMapping("/cafes/{id}/upload-image")
    public ResponseEntity<?> uploadCafeImage(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file
    ) {
        try {

            String uploadDir = "uploads/";
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

            Path filePath = Paths.get(uploadDir + fileName);

            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            Cafe cafe = cafeRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Cafe not found"));

            cafe.setImageName(fileName);
            cafeRepository.save(cafe);

            return ResponseEntity.ok("Image uploaded successfully");

        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Upload failed");
        }
    }



}