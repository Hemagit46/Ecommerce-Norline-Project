package com.norline.entity;

import jakarta.persistence.*;

@Entity
@Table(name="users")
public class User {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable=false, unique=true)
  private String username;

  @Column(nullable=false, unique=true)
  private String email;

  @Column(nullable=false, unique=true)
  private String phone;

  @Column(nullable=false)
  private String password;

  @Column(nullable=false)
  private String role; // admin/customer

  @Column(columnDefinition = "TEXT")
  private String photo; // base64 or url

  // getters/setters
  public Long getId() { return id; }

  public String getUsername() { return username; }
  public void setUsername(String username) { this.username = username; }

  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }

  public String getPhone() { return phone; }
  public void setPhone(String phone) { this.phone = phone; }

  public String getPassword() { return password; }
  public void setPassword(String password) { this.password = password; }

  public String getRole() { return role; }
  public void setRole(String role) { this.role = role; }

  public String getPhoto() { return photo; }
  public void setPhoto(String photo) { this.photo = photo; }
}
