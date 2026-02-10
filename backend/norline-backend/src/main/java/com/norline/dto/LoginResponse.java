package com.norline.dto;

public class LoginResponse {
  private String username;
  private String role;
  private String email;
  private String phone;
  private String photo;

  // ✅ add token
  private String token;

  public LoginResponse() {}

  public LoginResponse(String username, String role, String email, String phone, String photo, String token) {
    this.username = username;
    this.role = role;
    this.email = email;
    this.phone = phone;
    this.photo = photo;
    this.token = token;
  }

  public String getUsername() { return username; }
  public void setUsername(String username) { this.username = username; }

  public String getRole() { return role; }
  public void setRole(String role) { this.role = role; }

  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }

  public String getPhone() { return phone; }
  public void setPhone(String phone) { this.phone = phone; }

  public String getPhoto() { return photo; }
  public void setPhoto(String photo) { this.photo = photo; }

  public String getToken() { return token; }
  public void setToken(String token) { this.token = token; }
}
