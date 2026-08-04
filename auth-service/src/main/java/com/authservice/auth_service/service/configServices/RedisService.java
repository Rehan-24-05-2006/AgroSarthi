package com.authservice.auth_service.service.configServices;

import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;

@Service
@RequiredArgsConstructor
public class RedisService {

    private final RedisTemplate<String, Object> template;

    // set Data
    public void save(String key, Object value, Duration duration) {
        template.opsForValue().set(key, value, duration);
    }

    // Get Data
    public Object get(String key) {
        template.opsForValue().get(key);
        return key;
    }

    // Delete Redis for caches
    public void delete(String key) {
        template.delete(key);
    }

}
