package com.authservice.auth_service.controller;

import com.authservice.auth_service.dto.LoginRequest;
import com.authservice.auth_service.dto.LoginResponse;
import com.authservice.auth_service.dto.RegisterRequest;
import com.authservice.auth_service.service.AdminService;
import com.authservice.auth_service.service.OtpService;
import com.authservice.auth_service.service.UserService;
import com.authservice.auth_service.service.configServices.AuthService;
import lombok.RequiredArgsConstructor;
import org.example.auth.FarmerName;
import org.example.notificationEvents.OtpEvent;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;
    private final AuthService authService;
    private final OtpService otpService;
    private final AdminService adminService;

    // user register
    @PostMapping("/register")
    public ResponseEntity<Boolean> userRegister(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(userService.userRegister(request));
    }

    // Admin Register
    @PostMapping("/admin/register")
    public ResponseEntity<Boolean> adminRegister(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(adminService.adminRegister(request));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> userLogin(@RequestBody LoginRequest loginRequest) {
        return ResponseEntity.ok(authService.login(loginRequest));
    }

    @PostMapping("/otp-generate")
    public ResponseEntity<Boolean> generateOtp(@RequestBody RegisterRequest request) {
        otpService.generateOtp(request);
        return ResponseEntity.ok(true);
    }

    @PostMapping("/otp-varify")
    public ResponseEntity<Boolean> varifyOtp(@RequestBody OtpEvent otpEvent) {
        return ResponseEntity.ok(
                otpService.verifyOtp(otpEvent)
        );
    }

    @PostMapping("/otp-regenerate")
    public ResponseEntity<Boolean> regenerateOtp(@RequestBody RegisterRequest request) {
        otpService.regenerateOtp(request);
        return ResponseEntity.ok(true);
    }

    @PostMapping("/get-name")
    public ResponseEntity<FarmerName> getFarmerName(@RequestHeader("X-User-Id") Long id) {
        return ResponseEntity.ok(userService.getFarmerName(id));
    }

}
