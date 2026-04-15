package com.tablixy.backend.controller;

import com.tablixy.backend.model.Order;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

@RestController
public class OrderController {

    private final List<Order> orders = new ArrayList<>();

    @PostMapping("/api/orders")
    public String createOrder(@RequestBody Order order) {
        orders.add(order);
        return "Order received";
    }

    @GetMapping("/api/orders")
    public List<Order> getOrders() {
        return orders;
    }
}
