package com.weather.weather_service.consumer;

import com.weather.weather_service.producer.WeatherCheck;
import lombok.RequiredArgsConstructor;
import org.example.userEvents.TemperatureAlertEvent;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ConsumerService {

    private final WeatherCheck weatherCheck;

    @KafkaListener(topics = "rain-alert-weather", groupId = "users-group")
    public void cityList(TemperatureAlertEvent event) {
        weatherCheck.checkRain(event);
    }

}
