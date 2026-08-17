package com.authservice.auth_service.service.configServices;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.adminEvents.AdminNotification;
import org.example.adminEvents.UsersData;
import org.example.auth.UserRegisterEvent;
import org.example.notificationEvents.OtpEvent;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProducerService {

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public void sendOtpEvent(String otp, String email) {

        OtpEvent event = new OtpEvent(otp, email);

        System.out.println(event);
        kafkaTemplate.send("otp-generate", event);
        System.out.println("Event Successfully sent");
    }

    public void saveUserInsideAdmin(Long userId, String name, String email) {
        UsersData event = new UsersData(userId, name, email);
        kafkaTemplate.send("userInfo-save", event);
    }

    public void UserAddNotificationEvent(String userName, String email) {
        AdminNotification event = new AdminNotification();
        event.setSubject("Name User Added");
        event.setMessage("User is " + userName + ", and email is " + email + ", this time : " + LocalDateTime.now());
        kafkaTemplate.send("notification-save", event);
    }

    public void UserRegister(String name, String email) {
        UserRegisterEvent event = new UserRegisterEvent(name, email);
        kafkaTemplate.send("user-register-event", event);
    }

}
