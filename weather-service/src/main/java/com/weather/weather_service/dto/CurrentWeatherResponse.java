package com.weather.weather_service.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CurrentWeatherResponse {

    private String city;
    private Double temperature;
    private Integer humidity;
    private Double windSpeed;
    private String description;
    private LocalDateTime fetchedAt;

}
