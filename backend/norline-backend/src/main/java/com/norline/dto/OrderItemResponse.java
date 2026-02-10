package com.norline.dto;

public class OrderItemResponse {
  public Long id;
  public String name;
  public String image;
  public Integer quantity;
  public Double price;

  public OrderItemResponse(Long id, String name, String image, Integer quantity, Double price) {
    this.id = id;
    this.name = name;
    this.image = image;
    this.quantity = quantity;
    this.price = price;
  }
}
