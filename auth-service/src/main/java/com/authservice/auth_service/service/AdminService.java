package com.authservice.auth_service.service;


import com.authservice.auth_service.dto.RegisterRequest;
import com.authservice.auth_service.entity.Admin;
import com.authservice.auth_service.entity.Role;
import com.authservice.auth_service.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    // Admin Register
    public Boolean adminRegister(RegisterRequest request) {

        boolean exist = adminRepository.existsByEmail(request.getEmail());

        if (exist) {
            throw new RuntimeException("User All ready exist By email -> AdminService.java");
        }

        Admin admin = new Admin();
        admin.setName(request.getName());
        admin.setEmail(request.getEmail());
        admin.setPassword(passwordEncoder.encode(request.getPassword()));
        admin.setRole(Role.ADMIN);
        adminRepository.save(admin);
        log.info("Admin Registered Successfully Done !");
        return true;
    }

}
