package com.adviseryservice.advisory_service.client;

import org.example.advisery.CropAdvisory;
import org.example.crop_recommendation.CropRecommendationResponse;
import org.example.geminiEvents.CropRecommendationRequest;
import org.example.geminiEvents.DetectionRequest;
import org.example.geminiEvents.DetectionResponse;
import org.example.geminiEvents.GeminiRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "gemini-service")
public interface GeminiClient {

    @PostMapping("/gemini/crop-root-map")
    CropAdvisory cropAdvisory(@RequestBody GeminiRequest geminiRequest);

    @PostMapping("gemini/crop-recommendation")
    CropRecommendationResponse generateCropRecommendation(CropRecommendationRequest request);

}
