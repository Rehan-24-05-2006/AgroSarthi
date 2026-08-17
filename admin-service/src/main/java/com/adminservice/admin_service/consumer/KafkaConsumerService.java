package com.adminservice.admin_service.consumer;

import com.adminservice.admin_service.service.AdminService;
import com.adminservice.admin_service.service.HitCountsService;
import com.adminservice.admin_service.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.example.adminEvents.*;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class KafkaConsumerService {

    private final AdminService adminService;
    private final HitCountsService hitCountsService;
    private final NotificationService notificationService;

    @KafkaListener(topics = "userInfo-save", groupId = "admin-group")
    public void userSave(UsersData user) {
        adminService.userSave(user);
    }

    @KafkaListener(topics = "farmerInfo-save", groupId = "admin-group")
    public void userSave(FarmerData farmer) {
        adminService.farmersSave(farmer);
    }

    @KafkaListener(topics = "weatherHite-count", groupId = "admin-group")
    public void weatherHiteCount(WeatherHite weatherHite) {
        hitCountsService.weatherHiteCuntSave(weatherHite);
    }

    @KafkaListener(topics = "geminiHite-count", groupId = "admin-group")
    public void weatherHiteCount(GeminiHite geminiHite) {
        hitCountsService.geminiHitCountSave(geminiHite);
    }

    @KafkaListener(topics = "notification-save", groupId = "admin-group")
    public void saveNotifications(AdminNotification notification) {
        notificationService.saveNotification(
                notification.getSubject(),
                notification.getMessage()
        );
    }

}
