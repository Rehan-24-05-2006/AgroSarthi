package com.gemini_service.gemini_service.producer;

import lombok.RequiredArgsConstructor;
import org.example.adminEvents.GeminiHite;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProducerService {

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public void sendGeminiHiteCount(Long count) {
        GeminiHite event = new GeminiHite(count);
        kafkaTemplate.send("geminiHite-count", event);
    }

}
