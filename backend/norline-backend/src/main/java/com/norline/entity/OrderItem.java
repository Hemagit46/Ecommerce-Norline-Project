package com.norline.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "order_items")
public class OrderItem {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "order_id", nullable = false)
  private Order order;

  @Column(nullable = false)
  private Long productId;

  @Column(nullable = false)
  private String name;

  @Column(nullable = false)
  private Double price;

  @Column(nullable = false)
  private Integer quantity;

  @Column(columnDefinition = "TEXT")
  private String image;

  public OrderItem() {}

  // getters/setters
  public Long getId() { return id; }

  public Order getOrder() { return order; }
  public void setOrder(Order order) { this.order = order; }

  public Long getProductId() { return productId; }
  public void setProductId(Long productId) { this.productId = productId; }

  public String getName() { return name; }
  public void setName(String name) { this.name = name; }

  public Double getPrice() { return price; }
  public void setPrice(Double price) { this.price = price; }

  public Integer getQuantity() { return quantity; }
  public void setQuantity(Integer quantity) { this.quantity = quantity; }

  public String getImage() { return image; }
  public void setImage(String image) { this.image = image; }
}
