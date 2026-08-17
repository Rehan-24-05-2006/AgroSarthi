package com.adminservice.admin_service.controller;

import com.adminservice.admin_service.dto.CitiList;
import com.adminservice.admin_service.entity.Notification;
import com.adminservice.admin_service.entity.Farmers;
import com.adminservice.admin_service.entity.HitCountGeminiORWeather;
import com.adminservice.admin_service.service.AdminService;
import com.adminservice.admin_service.service.HitCountsService;
import com.adminservice.admin_service.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
@RequiredArgsConstructor
@Slf4j
public class AdminController {

    private final AdminService adminService;
    private final HitCountsService hitCountsService;
    private final NotificationService notificationService;


    @GetMapping("/all-farmers")
    public ResponseEntity<List<Farmers>> getAllFarmers() {
        return ResponseEntity.ok(adminService.getAllFarmers());
    }

    @GetMapping("/all-location")
    public ResponseEntity<CitiList> getLocations() {
        return ResponseEntity.ok(adminService.getCityUsers());
    }

    @GetMapping("/get/api-hit")
    public ResponseEntity<HitCountGeminiORWeather> getApiHit() {
        return ResponseEntity.ok(hitCountsService.getApiHit());
    }

    @GetMapping("/delete/farmer/{userId}")
    public ResponseEntity<Boolean> deleteFarmer(@PathVariable Long userId) {
        return ResponseEntity.ok(adminService.deleteFarmer(userId));
    }

    @GetMapping("/all/get-notification")
    public ResponseEntity<List<Notification>> getAllNotifications() {
        return ResponseEntity.ok(notificationService.getAllNotifications());
    }


    @GetMapping("/test")
    public String test() {
        return "Admin is Test Successfully Run :)";
    }
}
