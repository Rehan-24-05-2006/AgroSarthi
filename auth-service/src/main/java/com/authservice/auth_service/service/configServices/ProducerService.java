package com.authservice.auth_service.service.configServices;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.notificationEvents.OtpEvent;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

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

}
