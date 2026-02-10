package com.norline.controller;

import com.norline.dto.LoginRequest;
import com.norline.dto.LoginResponse;
import com.norline.dto.RegisterRequest;
import com.norline.dto.ResetPasswordRequest;
import com.norline.service.AuthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // ================= LOGIN =================
    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest req) {
        return authService.login(req);
    }

    // ================= REGISTER =================
    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest req) {
        return authService.register(req);
    }

    // ================= RESET PASSWORD =================
    @PutMapping("/reset-password")
    public String resetPassword(@RequestBody ResetPasswordRequest req) {
        return authService.resetPassword(req);
    }
}
