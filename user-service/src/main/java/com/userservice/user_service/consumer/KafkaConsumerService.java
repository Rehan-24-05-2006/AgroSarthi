package com.userservice.user_service.consumer;

import com.userservice.user_service.service.UserService;
import lombok.RequiredArgsConstructor;
import org.example.adminEvents.UserIdInfo;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class KafkaConsumerService {

    private final UserService userService;

    @KafkaListener(topics = "delete-farmer", groupId = "farmer-group")
    public void deleteFarmer(UserIdInfo event) {
        userService.deleteFarmer(event.getUserId());
    }
}
