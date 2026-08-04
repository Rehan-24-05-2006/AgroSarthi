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
@Document(collection = "weather_history")
public class WeatherHistory {

    @Id
    private String id;

    private String city;

    private Double temperature;

    private Integer humidity;

    private Double windSpeed;

    private String description;

    private LocalDateTime fetchedAt;

}