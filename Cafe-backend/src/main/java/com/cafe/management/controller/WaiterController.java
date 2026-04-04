package com.cafe.management.controller;

import com.cafe.management.entity.Order;
import com.cafe.management.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/waiter")
@CrossOrigin
public class WaiterController {

    @Autowired
    private OrderRepository orderRepository;

    // Get READY orders
    @GetMapping("/ready-orders")
    public List<Order> getReadyOrders() {
        return orderRepository.findByStatus("READY");
    }
    @PutMapping("/serve/{orderId}")
    public Order serveOrder(@PathVariable Long orderId){

        Order order = orderRepository.findById(orderId).orElseThrow();

        order.setstatus("SERVED");

        return orderRepository.save(order);
    }
}