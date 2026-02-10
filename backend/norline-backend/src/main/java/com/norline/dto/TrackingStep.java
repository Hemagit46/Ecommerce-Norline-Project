package com.norline.dto;

public class TrackingStep {
  public String status;
  public String time;
  public boolean completed;

  public TrackingStep(String status, String time, boolean completed) {
    this.status = status;
    this.time = time;
    this.completed = completed;
  }
}
