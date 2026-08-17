package com.authservice.auth_service.service;

import com.authservice.auth_service.dto.RegisterRequest;
import com.authservice.auth_service.entity.Admin;
import com.authservice.auth_service.entity.Role;
import com.authservice.auth_service.entity.Users;
import com.authservice.auth_service.repository.AdminRepository;
import com.authservice.auth_service.repository.UserRepository;
import com.authservice.auth_service.service.configServices.ProducerService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.auth.FarmerName;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserService {

    public final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private ProducerService producerService;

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

        try {
            Users dto = userRepository.findByEmail(user.getEmail()).orElse(null);
            if (dto == null) {
                throw new RuntimeException("Not event sent to Admin");
            }
            producerService.saveUserInsideAdmin(dto.getId(), dto.getName(), dto.getEmail());
            producerService.UserAddNotificationEvent(user.getName(), user.getEmail());
        } catch (Exception e) {
            log.error(String.valueOf(e));
        }

        return true;
    }

    public FarmerName getFarmerName(Long id) {
        Users user = userRepository.findById(id).orElse(null);
        if (user == null) {
            throw new RuntimeException("User Not found : -> AuthService.java");
        }
        return new FarmerName(user.getName());
    }

    public void deleteUser(Long userId) {
        boolean b = userRepository.existsById(userId);
        if (b) userRepository.deleteById(userId);
    }
}
