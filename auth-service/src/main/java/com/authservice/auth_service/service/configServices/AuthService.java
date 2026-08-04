package com.authservice.auth_service.service.configServices;

import com.authservice.auth_service.dto.LoginRequest;
import com.authservice.auth_service.dto.LoginResponse;
import com.authservice.auth_service.entity.Admin;
import com.authservice.auth_service.entity.Users;
import com.authservice.auth_service.repository.AdminRepository;
import com.authservice.auth_service.repository.UserRepository;
import com.authservice.auth_service.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public LoginResponse login(LoginRequest loginRequest) {

        Users user = userRepository.findByEmail(loginRequest.getEmail()).orElse(null);

        if (user != null &&
                passwordEncoder.matches(
                        loginRequest.getPassword(),
                        user.getPassword())) {

            String token = jwtService.generateToken(user.getId(), user.getEmail(), user.getRole().name());
            return new LoginResponse(
                    token,
                    user.getRole().name(),
                    user.getEmail()
            );
        }

        Admin admin = adminRepository.findByEmail(loginRequest.getEmail()).orElse(null);

        if (admin != null &&
                passwordEncoder.matches(
                        loginRequest.getPassword(),
                        admin.getPassword())) {

            String token = jwtService.generateToken(admin.getId(), admin.getEmail(), admin.getRole().name());

            return new LoginResponse(
                    token,
                    admin.getRole().name(),
                    admin.getEmail()
            );
        }

        throw new RuntimeException("User Not Valid Please Enter email, password to be correct : -> AuthService.java");
    }
}
