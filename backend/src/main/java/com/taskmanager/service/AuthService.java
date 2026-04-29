package com.taskmanager.service;

import com.taskmanager.model.entity.User;
import com.taskmanager.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Collections;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public User registerUser(String email, String password, String name) {
        User user = User.builder()
                .email(email)
                .password(passwordEncoder.encode(password))
                .name(name)
                .roles(Collections.singleton("ROLE_USER"))
                .build();
                
        // Objects.requireNonNull resolves the 'Null type safety' Severity 4 warning
        return Objects.requireNonNull(userRepository.save(user));
    }
}