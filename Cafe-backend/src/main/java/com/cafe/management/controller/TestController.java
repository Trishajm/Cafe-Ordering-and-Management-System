package com.cafe.management.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/api/test/secure")
    public ResponseEntity<String> secureTest() {
        return ResponseEntity.ok("JWT WORKING");
    }
}