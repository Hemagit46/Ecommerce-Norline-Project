package com.norline.controller;

import com.norline.dto.CreateOrderRequest;
import com.norline.dto.OrderResponse;
import com.norline.dto.UpdateOrderStatusRequest;
import com.norline.service.OrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173") // Vite default
public class OrderController {

  private final OrderService orderService;

  public OrderController(OrderService orderService) {
    this.orderService = orderService;
  }

  // Customer: create order
  @PostMapping
  public OrderResponse create(@RequestBody CreateOrderRequest req) {
    return orderService.create(req);
  }

  // Admin: list all orders
  @GetMapping
  public List<OrderResponse> all() {
    return orderService.getAll();
  }

  // Customer: list orders by username
  @GetMapping("/user/{username}")
  public List<OrderResponse> byUser(@PathVariable String username) {
    return orderService.getByUsername(username);
  }

  // Admin: update delivery status
  @PutMapping("/{id}/status")
  public OrderResponse updateStatus(@PathVariable Long id, @RequestBody UpdateOrderStatusRequest req) {
    return orderService.updateStatus(id, req.getStatus());
  }
}
