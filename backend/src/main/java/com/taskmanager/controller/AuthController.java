package com.taskmanager.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        // --- YOUR 3 HARDCODED CREDENTIALS ---
        boolean isUser1 = "admin@task.com".equals(email) && "admin123".equals(password);
        boolean isUser2 = "kaja@task.com".equals(email) && "kaja123".equals(password);
        boolean isUser3 = "demo@task.com".equals(email) && "demo123".equals(password);

        // If they match any of the 3 accounts, let them in!
        if (isUser1 || isUser2 || isUser3) {
            Map<String, String> response = new HashMap<>();
            // We pass a simple token so the React frontend "Bouncer" knows they are legit
            response.put("accessToken", "validated-user-token"); 
            return ResponseEntity.ok(response);
        } else {
            // Kick them out if it doesn't match
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
    }
}