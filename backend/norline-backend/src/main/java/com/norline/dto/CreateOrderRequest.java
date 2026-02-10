package com.norline.dto;

import java.util.List;

public class CreateOrderRequest {
  private String username;
  private String shippingAddress;
  private String paymentMethod;
  private List<CreateOrderItemRequest> items;

  public String getUsername() { return username; }
  public void setUsername(String username) { this.username = username; }

  public String getShippingAddress() { return shippingAddress; }
  public void setShippingAddress(String shippingAddress) { this.shippingAddress = shippingAddress; }

  public String getPaymentMethod() { return paymentMethod; }
  public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }

  public List<CreateOrderItemRequest> getItems() { return items; }
  public void setItems(List<CreateOrderItemRequest> items) { this.items = items; }
}
