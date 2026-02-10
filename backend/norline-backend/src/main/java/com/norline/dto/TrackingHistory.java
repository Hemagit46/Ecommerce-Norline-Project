package com.norline.dto;

public class TrackingHistory {
  public String date;
  public String time;
  public String description;
  public String location;

  public TrackingHistory(String date, String time, String description, String location) {
    this.date = date;
    this.time = time;
    this.description = description;
    this.location = location;
  }
}
