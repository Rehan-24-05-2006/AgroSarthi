package com.gemini_service.gemini_service.controller;

import com.gemini_service.gemini_service.service.GeminiService;
import lombok.RequiredArgsConstructor;
import org.example.advisery.CropAdvisory;
import org.example.crop_recommendation.CropRecommendationResponse;
import org.example.geminiEvents.CropRecommendationRequest;
import org.example.geminiEvents.DetectionRequest;
import org.example.geminiEvents.DetectionResponse;
import org.example.geminiEvents.GeminiRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Base64;

@RestController
@RequiredArgsConstructor
@RequestMapping("/gemini")
public class GeminiController {

    private final GeminiService geminiService;

    @PostMapping("/detect")
    public DetectionResponse detectDisease(
            @RequestBody DetectionRequest request) {

        return geminiService.imageDetection(request);
    }

    @PostMapping("/crop-root-map")
    public ResponseEntity<CropAdvisory> cropAdvisory(@RequestBody GeminiRequest request) {
        return ResponseEntity.ok(geminiService.cropAdvisory(request));
    }

    @PostMapping("/crop-recommendation")
    public ResponseEntity<CropRecommendationResponse> generateCropRecommendation(CropRecommendationRequest request) {
        return ResponseEntity.ok(geminiService.generateCropRecommendation(request));
    }

    @GetMapping
    public String test() {
        return "Gemini Test case run";
    }
}
