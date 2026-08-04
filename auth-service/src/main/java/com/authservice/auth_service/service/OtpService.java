package com.authservice.auth_service.service;

import com.authservice.auth_service.dto.RegisterRequest;
import com.authservice.auth_service.service.configServices.ProducerService;
import com.authservice.auth_service.service.configServices.RedisService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.notificationEvents.OtpEvent;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Random;

@Service
@RequiredArgsConstructor
@Slf4j
public class OtpService {

    private final RedisService redisService;
    private final ProducerService producerService;
    private final UserService userService;

    // Generate OTP
    public void generateOtp(RegisterRequest user) {
        String otp = String.valueOf(
                100000 + new Random().nextInt(900000));

        String otpkey = "otp:" + user.getEmail();
        redisService.save(otpkey, otp, Duration.ofMinutes(5));
        log.info("save otp in Redis");

        String userKey = "user:" + user.getEmail();
        redisService.save(userKey, user, Duration.ofMinutes(5));
        log.info("save user in redis");

        producerService.sendOtpEvent(otp, user.getEmail());

    }

    public Boolean verifyOtp(OtpEvent otpEvent) {

        String otpKey = "otp:" + otpEvent.getEmail();

        Object otpValue = redisService.get(otpKey);

        if (otpValue == null) {
            log.info("OTP expired or not found");
            return false;
        }

        String savedOtp = otpValue.toString();

        if(savedOtp.equals(otpEvent.getOtp())) {

            redisService.delete(otpKey);

            log.info("OTP Matched");

            Object userData = redisService.get("user:" + otpEvent.getEmail());

            if(userData == null){
                log.info("User registration data not found");
                return false;
            }

            RegisterRequest request = (RegisterRequest) userData;

            return userService.userRegister(request);
        }

        log.info("Invalid OTP");
        return false;
    }


    public void regenerateOtp(RegisterRequest request) {
        redisService.delete("otp:" + request.getEmail());
        generateOtp(request);
        log.info("Resend OTP success full");
    }
}
