package com.authservice.auth_service.consumer;

import com.authservice.auth_service.service.UserService;
import lombok.RequiredArgsConstructor;
import org.example.adminEvents.UserIdInfo;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class KafkaConsumerService {

    private final UserService userService;

    @KafkaListener(topics = "delete-user", groupId = "auth-group")
    public void deleteUserDataEvent(UserIdInfo event) {
        userService.deleteUser(event.getUserId());
    }

}
