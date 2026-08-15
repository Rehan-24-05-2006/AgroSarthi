package com.authservice.auth_service.service;

import com.authservice.auth_service.dto.RegisterRequest;
import com.authservice.auth_service.entity.Role;
import com.authservice.auth_service.entity.Users;
import com.authservice.auth_service.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.example.auth.FarmerName;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    public final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // Register user
    public Boolean userRegister(RegisterRequest request) {
        boolean exist = userRepository.existsByEmail(request.getEmail());

        if (exist) {
            throw new RuntimeException("User All ready exist By email -> UserService.java");
        }
        Users user = new Users();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.USER);
        userRepository.save(user);

        return true;
    }

    public FarmerName getFarmerName(Long id) {
        Users user = userRepository.findById(id).orElse(null);
        if (user == null) {
            throw new RuntimeException("User Not found : -> AuthService.java");
        }
        return new FarmerName(user.getName());
    }
}
