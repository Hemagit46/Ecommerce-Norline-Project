package com.norline.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "orders")
public class Order {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String username;

  @Column(nullable = false)
  private String status; // Pending / In Transit / Delivered / Cancelled

  @Column(nullable = false)
  private Double total;

  @Column(columnDefinition = "TEXT")
  private String shippingAddress;

  @Column(columnDefinition = "TEXT")
  private String paymentMethod;

  private LocalDateTime createdAt;

  @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<OrderItem> items = new ArrayList<>();

  public Order() {}

  @PrePersist
  public void onCreate() {
    this.createdAt = LocalDateTime.now();
  }

  // getters/setters
  public Long getId() { return id; }

  public String getUsername() { return username; }
  public void setUsername(String username) { this.username = username; }

  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }

  public Double getTotal() { return total; }
  public void setTotal(Double total) { this.total = total; }

  public String getShippingAddress() { return shippingAddress; }
  public void setShippingAddress(String shippingAddress) { this.shippingAddress = shippingAddress; }

  public String getPaymentMethod() { return paymentMethod; }
  public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }

  public LocalDateTime getCreatedAt() { return createdAt; }

  public List<OrderItem> getItems() { return items; }
  public void setItems(List<OrderItem> items) { this.items = items; }
}
