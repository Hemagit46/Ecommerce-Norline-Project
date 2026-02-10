package com.norline.dto;

public class UserResponse {
  public String username;
  public String email;
  public String phone;
  public String role;
  public String photo;

  public UserResponse() {}

  public UserResponse(String username, String email, String phone, String role, String photo) {
    this.username = username;
    this.email = email;
    this.phone = phone;
    this.role = role;
    this.photo = photo;
  }
}
