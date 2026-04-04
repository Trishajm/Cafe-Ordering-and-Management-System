package com.cafe.management.controller;

import com.cafe.management.dto.FoodRequest;
import com.cafe.management.entity.Cafe;
import com.cafe.management.entity.MenuItem;
import com.cafe.management.repository.CafeRepository;
import com.cafe.management.repository.MenuItemRepository;

import com.cafe.management.service.MenuItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;


import java.io.IOException;
import java.nio.file.*;
import java.util.*;
import java.util.List;
import java.lang.RuntimeException;

import static java.awt.SystemColor.menu;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class MenuItemController {



    @Autowired
    private MenuItemService menuItemService;

    @PostMapping("/owner/cafes/{cafeId}/menu")
    public ResponseEntity<MenuItem> addFood(
            @PathVariable Long cafeId,
            @ModelAttribute FoodRequest request,
            @RequestParam(value="images",required=false) MultipartFile[] images
    ) throws IOException {

        MenuItem food = menuItemService.addFood(cafeId, request, images);

        return ResponseEntity.ok(food);
    }
    @GetMapping("/owner/cafes/{cafeId}/menu")
    public ResponseEntity<List<MenuItem>> getMenu(@PathVariable Long cafeId) {

        List<MenuItem> menu = menuItemService.getMenu(cafeId);

        return ResponseEntity.ok(menu);
    }
}