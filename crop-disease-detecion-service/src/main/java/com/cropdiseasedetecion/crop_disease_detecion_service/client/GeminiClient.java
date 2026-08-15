package com.cropdiseasedetecion.crop_disease_detecion_service.client;

import org.example.geminiEvents.DetectionRequest;
import org.example.geminiEvents.DetectionResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "gemini-service")
public interface GeminiClient {

    @PostMapping("/gemini/detect")
    DetectionResponse detectDisease(@RequestBody DetectionRequest request);

}
