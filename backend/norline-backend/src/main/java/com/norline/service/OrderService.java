package com.norline.service;

import com.norline.dto.*;
import com.norline.entity.Order;
import com.norline.entity.OrderItem;
import com.norline.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

  private final OrderRepository orderRepository;

  public OrderService(OrderRepository orderRepository) {
    this.orderRepository = orderRepository;
  }

  public OrderResponse create(CreateOrderRequest req) {
    if (req.getItems() == null || req.getItems().isEmpty()) {
      throw new RuntimeException("Order items required");
    }

    Order order = new Order();
    order.setUsername(req.getUsername());
    order.setStatus("Pending");
    order.setShippingAddress(req.getShippingAddress());
    order.setPaymentMethod(req.getPaymentMethod());

    double total = 0;
    List<OrderItem> items = new ArrayList<>();

    for (CreateOrderItemRequest i : req.getItems()) {
      OrderItem oi = new OrderItem();
      oi.setOrder(order);
      oi.setProductId(i.getProductId());
      oi.setName(i.getName());
      oi.setPrice(i.getPrice());
      oi.setQuantity(i.getQuantity());
      oi.setImage(i.getImage());

      total += (i.getPrice() * i.getQuantity());
      items.add(oi);
    }

    order.setTotal(total);
    order.setItems(items);

    Order saved = orderRepository.save(order);
    return toResponse(saved);
  }

  public List<OrderResponse> getAll() {
    return orderRepository.findAll().stream().map(this::toResponse).toList();
  }

  public List<OrderResponse> getByUsername(String username) {
    return orderRepository.findByUsernameOrderByIdDesc(username)
        .stream().map(this::toResponse).toList();
  }

  public OrderResponse updateStatus(Long id, String status) {
    Order order = orderRepository.findById(id)
        .orElseThrow(() -> new RuntimeException("Order not found"));

    order.setStatus(status);
    return toResponse(orderRepository.save(order));
  }

  private OrderResponse toResponse(Order o) {
    OrderResponse r = new OrderResponse();
    r.id = o.getId();
    r.status = o.getStatus();
    r.total = o.getTotal();

    // UI expects readable date
    if (o.getCreatedAt() != null) {
      r.date = o.getCreatedAt().format(DateTimeFormatter.ofPattern("dd MMM yyyy"));
      r.expectedDelivery = o.getCreatedAt().plusDays(3).format(DateTimeFormatter.ofPattern("dd MMM yyyy"));
    } else {
      r.date = "";
      r.expectedDelivery = "";
    }

    r.shippingAddress = o.getShippingAddress() != null ? o.getShippingAddress() : "Not provided";
    r.paymentMethod = o.getPaymentMethod() != null ? o.getPaymentMethod() : "Pay on Delivery";

    // items
    r.items = o.getItems().stream()
        .map(i -> new OrderItemResponse(i.getProductId(), i.getName(), i.getImage(), i.getQuantity(), i.getPrice()))
        .toList();

    // breakdown (simple)
    r.subtotal = r.total;
    r.shipping = 0.0;
    r.tax = 0.0;

    // tracking (generated based on status)
    r.trackingSteps = buildSteps(r.status);
    r.trackingHistory = buildHistory(r.date, r.shippingAddress);

    return r;
  }

  private List<TrackingStep> buildSteps(String status) {
    boolean p = true;
    boolean proc = "Pending".equalsIgnoreCase(status) || "In Transit".equalsIgnoreCase(status) || "Delivered".equalsIgnoreCase(status);
    boolean transit = "In Transit".equalsIgnoreCase(status) || "Delivered".equalsIgnoreCase(status);
    boolean del = "Delivered".equalsIgnoreCase(status);

    List<TrackingStep> steps = new ArrayList<>();
    steps.add(new TrackingStep("Receiving orders", "09:00 AM", p));
    steps.add(new TrackingStep("Order processing", "12:30 PM", proc));
    steps.add(new TrackingStep("Being delivered", transit ? "On the way" : "Pending", transit));
    steps.add(new TrackingStep("Delivered", del ? "Completed" : "Pending", del));
    return steps;
  }

  private List<TrackingHistory> buildHistory(String date, String address) {
    List<TrackingHistory> h = new ArrayList<>();
    h.add(new TrackingHistory(date, "10:00 AM", "Order created", address));
    h.add(new TrackingHistory(date, "12:00 PM", "Order processing started", address));
    h.add(new TrackingHistory(date, "06:00 PM", "Shipment scheduled", address));
    return h;
  }
}
