package com.cafe.management.controller;

import com.cafe.management.dto.OrderRequestDTO;
import com.cafe.management.dto.OrderItemDTO;
import com.cafe.management.entity.*;
import com.cafe.management.repository.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/customer/orders")
@CrossOrigin
public class OrderController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CafeRepository cafeRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private CafeTableRepository cafeTableRepository;

    @PostMapping
    public Order createOrder(@RequestBody OrderRequestDTO request) {

        System.out.println("TOTAL FROM FRONTEND: " + request.getTotalAmount());

        User user = userRepository.findById(request.getUserId()).orElseThrow();
        Cafe cafe = cafeRepository.findById(request.getCafeId()).orElseThrow();

        Order order = new Order();

        order.setCustomer(user);
        order.setCafe(cafe);
        order.setTotalAmount(request.getTotalAmount());
        order.setPaymentMethod(request.getPaymentMethod());
        order.setOrderType(request.getOrderType());

        order.setCreatedAt(LocalDateTime.now());
        order.setOrderStatus("PLACED");
        order.setPaymentStatus("SUCCESS");
        order.setstatus("PLACED");

        // set table if dine-in
        if(request.getTableId() != null){
            CafeTable table = cafeTableRepository
                    .findById(request.getTableId())
                    .orElseThrow();

            order.setTable(table);
        }

        // Save order first
        Order savedOrder = orderRepository.save(order);

        // Save OrderItems
        List<OrderItem> items = new ArrayList<>();

        if(request.getItems() != null){

            for(OrderItemDTO dto : request.getItems()){

                MenuItem menuItem = menuItemRepository
                        .findById(dto.getMenuItemId())
                        .orElseThrow();

                OrderItem item = new OrderItem();

                item.setOrder(savedOrder);
                item.setMenuItem(menuItem);
                item.setQuantity(dto.getQuantity());
                item.setPrice(dto.getPrice());

                items.add(item);
            }

            orderItemRepository.saveAll(items);
        }

        savedOrder.setItems(items);

        return savedOrder;
    }
}