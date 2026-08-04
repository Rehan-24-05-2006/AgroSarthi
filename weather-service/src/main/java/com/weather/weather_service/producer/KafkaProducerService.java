package com.weather.weather_service.producer;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.notificationEvents.RainAlertEvent;
import org.example.userEvents.TemperatureAlertEvent;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Slf4j
public class KafkaProducerService {

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public void sendRainAlertEvent(RainAlertEvent event) {

        kafkaTemplate.send("rain-alert-notification", event)
                .whenComplete((result, ex) -> {
                    if (ex != null) {
                        System.out.println("Failed to send event: " + ex.getMessage());
                    } else {
                        System.out.println("Rain Alert event sent successfully");
                    }
                });
    }

}
