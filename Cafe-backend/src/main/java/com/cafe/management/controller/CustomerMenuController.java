package com.cafe.management.controller;

import com.cafe.management.entity.MenuItem;
import com.cafe.management.service.MenuItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customer")
@CrossOrigin
public class CustomerMenuController {

    @Autowired
    private MenuItemService menuItemService;

    @GetMapping("/cafes/{cafeId}/menu")
    public List<MenuItem> getCafeMenu(@PathVariable Long cafeId) {

        return menuItemService.getMenu(cafeId);
    }
}