package com.norline.controller;

import com.norline.dto.UpdateProfileRequest;
import com.norline.dto.UserProfileResponse;
import com.norline.entity.User;
import com.norline.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

  private final UserRepository userRepository;

  public UserController(UserRepository userRepository) {
    this.userRepository = userRepository;
  }

  @GetMapping("/{username}")
  public UserProfileResponse getProfile(@PathVariable String username) {
    User u = userRepository.findByUsername(username)
      .orElseThrow(() -> new RuntimeException("User not found"));

    return new UserProfileResponse(u.getUsername(), u.getEmail(), u.getPhone(), u.getRole(), u.getPhoto());
  }

  @PutMapping("/{username}")
  public UserProfileResponse updateProfile(@PathVariable String username, @RequestBody UpdateProfileRequest req) {
    User u = userRepository.findByUsername(username)
      .orElseThrow(() -> new RuntimeException("User not found"));

    // allow update only these
    u.setEmail(req.getEmail());
    u.setPhone(req.getPhone());
    u.setPhoto(req.getPhoto());

    User saved = userRepository.save(u);
    return new UserProfileResponse(saved.getUsername(), saved.getEmail(), saved.getPhone(), saved.getRole(), saved.getPhoto());
  }
}
