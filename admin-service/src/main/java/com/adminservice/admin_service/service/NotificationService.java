package com.adminservice.admin_service.service;

import com.adminservice.admin_service.entity.Notification;
import com.adminservice.admin_service.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;

    // Get All Notifications
    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }

    // save notification
    public void saveNotification(String subject, String message) {
        Notification notification = new Notification();
        notification.setSubject(subject);
        notification.setMessage(message);
        notificationRepository.save(notification);
    }

}
