package com.userservice.user_service.controller;

import com.userservice.user_service.dto.FarmerDashboard;
import com.userservice.user_service.dto.FarmerGetProfile;
import com.userservice.user_service.dto.FarmerRegisterRequest;
import com.userservice.user_service.entity.FarmerProfile;
import com.userservice.user_service.service.UserService;
import lombok.RequiredArgsConstructor;
import org.example.userEvents.FarmerProfileEvent;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequiredArgsConstructor
@RequestMapping("/farmer")
public class UserController {

    private final UserService userService;

    @PutMapping("/farmer-detail")
    public ResponseEntity<Boolean> farmerRegister(
            @RequestBody FarmerRegisterRequest request,
            @RequestHeader("X-User-Id") Long userId,
            @RequestHeader("X-User-Email") String userEmail
            ) {

        return ResponseEntity.ok(userService.saveFarmerDetails(userId, userEmail, request));
    }

    @GetMapping("/farmer-profile")
    public ResponseEntity<FarmerGetProfile> farmerGetProfile(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(userService.getFarmerProfile(userId));
    }

    // Get User Profile
    @PostMapping("/farmer-profile")
    public ResponseEntity<FarmerProfileEvent> getFarmerProfile(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(userService.farmerProfile(userId));
    }

    // delete details
    @DeleteMapping("/farmer-remove")
    public ResponseEntity<Boolean> removeFarmersProfile(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(userService.removeFarmerProfile(userId));
    }

    // Get FarmerDashboard
    @GetMapping("/farmer-dashboard")
    public ResponseEntity<FarmerDashboard> farmerDashboard(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(userService.farmerDashboard(userId));
    }

}
