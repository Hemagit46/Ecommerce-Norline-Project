package com.norline.config;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

  @ExceptionHandler(RuntimeException.class)
  public ResponseEntity<Map<String, Object>> handleRuntime(RuntimeException ex, HttpServletRequest req) {

    HttpStatus status = HttpStatus.BAD_REQUEST;

    // If invalid credentials, return 401 instead of 500
    if (ex.getMessage() != null && ex.getMessage().toLowerCase().contains("invalid credentials")) {
      status = HttpStatus.UNAUTHORIZED;
    }

    Map<String, Object> body = new LinkedHashMap<>();
    body.put("timestamp", LocalDateTime.now().toString());
    body.put("status", status.value());
    body.put("error", status.getReasonPhrase());
    body.put("message", ex.getMessage());
    body.put("path", req.getRequestURI());

    return ResponseEntity.status(status).body(body);
  }
}
