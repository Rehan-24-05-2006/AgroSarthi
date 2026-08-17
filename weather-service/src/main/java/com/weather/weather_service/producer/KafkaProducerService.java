package com.weather.weather_service.producer;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.adminEvents.WeatherHite;
import org.example.notificationEvents.RainAlertEvent;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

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

    public void sendWeatherHiteCount(Long count) {
        WeatherHite event = new WeatherHite(count);
        kafkaTemplate.send("weatherHite-count", event);
    }

}
