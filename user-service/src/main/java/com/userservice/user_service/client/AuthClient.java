package com.userservice.user_service.client;

import org.example.auth.FarmerName;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestHeader;

@FeignClient(name = "auth-service")
public interface AuthClient {

    @PostMapping("/auth/get-name")
    FarmerName postFarmerName(@RequestHeader("X-User-Id") Long id);

}
