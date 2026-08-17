package com.notification.notification_service.consumer;

import com.notification.notification_service.service.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.auth.UserRegisterEvent;
import org.example.notificationEvents.OtpEvent;
import org.example.notificationEvents.RainAlertEvent;
import org.example.notificationEvents.TaskCompletedAlert;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class ConsumerService {

    private final EmailService mailService;

    @KafkaListener(topics = "otp-generate", groupId = "notification-group")
    public void sendOtp(OtpEvent otpEvent) {
        mailService.sendOtp(otpEvent.getEmail(), otpEvent.getOtp());
    }

    @KafkaListener(topics = "rain-alert-notification", groupId = "notification-group")
    public void sendRainAlert(RainAlertEvent event) {
        event.getEmails().forEach(email ->
                mailService.sendRainAlertMail(event.getCity(), email, String.valueOf(event.getRainProbability()))
        );
    }

    @KafkaListener(topics = "task-complete-event", groupId = "notification-group")
    public void sendTaskCompletedAlert(TaskCompletedAlert event) {
        mailService.sendTaskCompleteMail(event.getEmail(), event.getTask());
    }

    @KafkaListener(topics = "user-register-event", groupId = "notification-group")
    public void sendUserRegisterConformation(UserRegisterEvent event) {
        mailService.sendUserRegisterConformationMail(event.getName(), event.getEmail());
    }
}
