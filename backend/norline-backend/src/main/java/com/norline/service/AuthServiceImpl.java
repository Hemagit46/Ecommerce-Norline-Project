package com.norline.service;

import com.norline.dto.*;
import com.norline.entity.User;
import com.norline.repository.UserRepository;
import com.norline.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

  private final UserRepository userRepository;
  private final JwtUtil jwtUtil;
  private final PasswordEncoder passwordEncoder;

  public AuthServiceImpl(UserRepository userRepository, JwtUtil jwtUtil, PasswordEncoder passwordEncoder) {
    this.userRepository = userRepository;
    this.jwtUtil = jwtUtil;
    this.passwordEncoder = passwordEncoder;
  }

  @Override
  public LoginResponse login(LoginRequest req) {
    User user = userRepository.findByUsername(req.getUsername())
        .orElseThrow(() -> new RuntimeException("Invalid credentials"));

    // ✅ BCrypt check
    if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
      throw new RuntimeException("Invalid credentials");
    }

    String token = jwtUtil.generateToken(user.getUsername(), user.getRole());

    return new LoginResponse(
        user.getUsername(),
        user.getRole(),
        user.getEmail(),
        user.getPhone(),
        user.getPhoto(),
        token
    );
  }

  @Override
  public String register(RegisterRequest req) {
    if (req.getUsername() == null || req.getUsername().isBlank()
        || req.getEmail() == null || req.getEmail().isBlank()
        || req.getPhone() == null || req.getPhone().isBlank()
        || req.getPassword() == null || req.getPassword().isBlank()) {
      throw new RuntimeException("All fields are required");
    }

    if (userRepository.findByUsername(req.getUsername()).isPresent()) {
      throw new RuntimeException("Username already exists");
    }
    if (userRepository.findByEmail(req.getEmail()).isPresent()) {
      throw new RuntimeException("Email already exists");
    }
    if (userRepository.findByPhone(req.getPhone()).isPresent()) {
      throw new RuntimeException("Phone already exists");
    }

    User u = new User();
    u.setUsername(req.getUsername());
    u.setEmail(req.getEmail());
    u.setPhone(req.getPhone());

    // ✅ BCrypt store
    u.setPassword(passwordEncoder.encode(req.getPassword()));

    // ✅ IMPORTANT: choose ONE rule
    // Rule A (admin-only signup): always admin
    u.setRole("admin");

    // If instead you want customer-only signup, use this:
    // u.setRole("customer");

    // If you want to accept role from request (NOT recommended):
    // u.setRole(req.getRole() == null || req.getRole().isBlank() ? "customer" : req.getRole().toLowerCase());

    userRepository.save(u);
    return "Account created!";
  }

  @Override
  public String resetPassword(ResetPasswordRequest req) {
    if (req.getIdentifier() == null || req.getIdentifier().isBlank()
        || req.getNewPassword() == null || req.getNewPassword().isBlank()) {
      throw new RuntimeException("All fields are required");
    }

    User user =
        userRepository.findByUsername(req.getIdentifier())
            .orElseGet(() -> userRepository.findByEmail(req.getIdentifier()).orElse(null));

    if (user == null) {
      user = userRepository.findByPhone(req.getIdentifier()).orElse(null);
    }

    if (user == null) throw new RuntimeException("User not found");

    // ✅ BCrypt store new password
    user.setPassword(passwordEncoder.encode(req.getNewPassword()));
    userRepository.save(user);

    return "Password updated!";
  }
}
