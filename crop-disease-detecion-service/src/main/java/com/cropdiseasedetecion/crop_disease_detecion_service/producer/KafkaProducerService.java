package com.cropdiseasedetecion.crop_disease_detecion_service.producer;

import com.cropdiseasedetecion.crop_disease_detecion_service.service.DetectionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.geminiEvents.DetectionRequestEvent;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class KafkaProducerService {

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public void sendCropDetection(String image, String description) {

        DetectionRequestEvent event = new DetectionRequestEvent(image, description);

        kafkaTemplate.send("detection-request-for-gemini", event)
                .whenComplete((result, ex) -> {
                    if(ex != null){
                        log.error("Failed to send event : {}", ex.getMessage());
                    }else{
                        log.info("Gemini send event sent successfully");
                    }
                });
    }

}
