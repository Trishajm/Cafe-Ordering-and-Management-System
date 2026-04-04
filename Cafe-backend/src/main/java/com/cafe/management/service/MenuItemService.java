package com.cafe.management.service;

import com.cafe.management.dto.FoodRequest;
import com.cafe.management.entity.Cafe;
import com.cafe.management.entity.MenuItem;
import com.cafe.management.repository.CafeRepository;
import com.cafe.management.repository.MenuItemRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;

@Service
public class MenuItemService {

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private CafeRepository cafeRepository;

    // Save menu item directly
    public MenuItem saveFood(MenuItem food) {
        return menuItemRepository.save(food);
    }

    // Get menu items for a cafe
    public List<MenuItem> getMenu(Long cafeId) {
        return menuItemRepository.findByCafe_Id(cafeId);
    }

    // Add new food item with images
    public MenuItem addFood(Long cafeId, FoodRequest request, MultipartFile[] images) throws IOException {

        Cafe cafe = cafeRepository.findById(cafeId)
                .orElseThrow(() -> new RuntimeException("Cafe not found"));

        List<String> imagePaths = new ArrayList<>();

        if (images != null && images.length > 0) {

            Path uploadDir = Paths.get("uploads/menu");

            if (!Files.exists(uploadDir)) {
                Files.createDirectories(uploadDir);
            }

            for (MultipartFile file : images) {

                if (file.isEmpty()) continue;

                String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();

                Path filePath = uploadDir.resolve(fileName);

                Files.write(filePath, file.getBytes());

                imagePaths.add("/uploads/menu/" + fileName);
            }
        }

        MenuItem food = new MenuItem();

        food.setName(request.getName());
        food.setCategory(request.getCategory());
        food.setType(request.getType());
        food.setPrice(request.getPrice());
        food.setPreparationTime(request.getPreparationTime());
        food.setDescription(request.getDescription());
        food.setAvailable(request.getAvailable());
        food.setCafe(cafe);
        food.setImages(imagePaths);

        return menuItemRepository.save(food);
    }
}