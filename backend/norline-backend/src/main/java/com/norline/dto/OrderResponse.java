package com.norline.dto;

import java.util.List;

public class OrderResponse {
  public Long id;
  public String date;
  public String status;
  public Double total;
  public List<OrderItemResponse> items;

  public String shippingAddress;
  public String paymentMethod;
  public String expectedDelivery;

  public Double subtotal;
  public Double shipping;
  public Double tax;

  public List<TrackingStep> trackingSteps;
  public List<TrackingHistory> trackingHistory;

  public OrderResponse() {}
}
