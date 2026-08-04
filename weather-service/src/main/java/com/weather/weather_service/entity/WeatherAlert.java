package com.weather.weather_service.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "weather_alerts")
public class WeatherAlert {

    @Id
    private String id;

    private String city;

    private String alertType;

    private String message;

    private LocalDateTime createdAt;

}