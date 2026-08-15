package com.adviseryservice.advisory_service.client;

import org.example.userEvents.FarmerProfileEvent;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestHeader;

@FeignClient(name = "user-service")
public interface UserClient {

    @PostMapping("/farmer/farmer-profile")
    FarmerProfileEvent getFarmerProfile(@RequestHeader("X-User-Id") Long userId);

}
