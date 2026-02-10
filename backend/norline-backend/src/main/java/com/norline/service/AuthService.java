package com.norline.service;

import com.norline.dto.LoginRequest;
import com.norline.dto.LoginResponse;
import com.norline.dto.RegisterRequest;
import com.norline.dto.ResetPasswordRequest;

public interface AuthService {
  LoginResponse login(LoginRequest req);
  String register(RegisterRequest req);
  String resetPassword(ResetPasswordRequest req);
}
