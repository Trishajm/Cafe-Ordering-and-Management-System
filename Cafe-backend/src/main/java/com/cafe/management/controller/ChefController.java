package com.cafe.management.controller;

import com.cafe.management.entity.Order;
import com.cafe.management.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/chef")
public class ChefController {

    @Autowired
    private OrderRepository orderRepository;

    @GetMapping("/orders/{cafeId}")
    public List<Order> getOrdersForChef(@PathVariable Long cafeId) {
        return orderRepository.findByCafeIdOrderByIdDesc(cafeId);
    }
    @PutMapping("/orders/{orderId}/status")
    public Order updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam String status
    ) {

        Order order = orderRepository.findById(orderId).orElseThrow();

        order.setstatus(status);

        return orderRepository.save(order);
    }
}
