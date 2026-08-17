package com.adminservice.admin_service.producer;

import lombok.RequiredArgsConstructor;
import org.example.adminEvents.UserIdInfo;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class KafkaProducerService {

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public void sendDeleteUserAndFarmer(Long userId) {

        UserIdInfo event = new UserIdInfo(userId);
        kafkaTemplate.send("delete-user", event);
        kafkaTemplate.send("delete-farmer", event);

    }

}
