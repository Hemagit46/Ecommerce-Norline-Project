package com.norline.dto;

public class UpdateProfileRequest {
  private String email;
  private String phone;
  private String photo;

  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }

  public String getPhone() { return phone; }
  public void setPhone(String phone) { this.phone = phone; }

  public String getPhoto() { return photo; }
  public void setPhoto(String photo) { this.photo = photo; }
}
