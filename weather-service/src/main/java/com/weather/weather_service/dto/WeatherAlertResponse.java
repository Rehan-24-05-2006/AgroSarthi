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
public class WeatherAlertResponse {

    private String city;
    private String alertType;
    private String message;
    private LocalDateTime createdAt;
}