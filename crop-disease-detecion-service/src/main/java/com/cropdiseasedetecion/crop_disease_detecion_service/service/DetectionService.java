package com.cropdiseasedetecion.crop_disease_detecion_service.service;

import com.cropdiseasedetecion.crop_disease_detecion_service.client.GeminiClient;
import lombok.RequiredArgsConstructor;
import org.example.geminiEvents.DetectionRequest;
import org.example.geminiEvents.DetectionResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Base64;

@Service
@RequiredArgsConstructor
public class DetectionService {

    private final GeminiClient geminiClient;

    public DetectionResponse analyze(MultipartFile image, String description) throws IOException {

        String imageBase64 =
                Base64.getEncoder()
                        .encodeToString(image.getBytes());

        DetectionRequest request = new DetectionRequest(imageBase64, description);

        System.out.println("Yaha tk aaa tha yr");
        return geminiClient.detectDisease(request);

    }
}
