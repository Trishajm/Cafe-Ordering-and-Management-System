package com.cafe.management.controller;

import com.cafe.management.entity.Cafe;
import com.cafe.management.entity.Order;
import com.cafe.management.repository.CafeRepository;
import com.cafe.management.repository.OrderRepository;
import com.cafe.management.service.CafeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/api/customer")
public class CustomerController {

    @Autowired
    private CafeService cafeService;

    @Autowired
    private OrderRepository orderRepository;

    @GetMapping("/cafes")
    public ResponseEntity<List<Cafe>> getAllCafes() {
        return ResponseEntity.ok(cafeService.getAllCafes());
    }

    @GetMapping("/orders/{userId}")
    public List<Order> getCustomerOrders(@PathVariable Long userId) {
        return orderRepository.findByCustomerId(userId);
    }

}
