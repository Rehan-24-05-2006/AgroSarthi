package com.cropdiseasedetecion.crop_disease_detecion_service.controller;

import com.cropdiseasedetecion.crop_disease_detecion_service.service.DetectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequiredArgsConstructor
@RequestMapping("/detection")
public class CropDetectionController {

    private final DetectionService detectionService;

    @PostMapping("/analyze")
    public ResponseEntity<?> detectionCrop(
            @RequestParam("image") MultipartFile image,
            @RequestParam("description") String description
            ) throws IOException {

        System.out.println("Running for Crop Detection Server");
        return ResponseEntity.ok(detectionService.analyze(image, description));
    }


//    @GetMapping
//    public String test() {
//        return "Crop Detection run";
//    }
}
