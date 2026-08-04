package com.weather.weather_service.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LocationWeatherResponse {

    private Double latitude;
    private Double longitude;

    private String city;

    private Double temperature;
    private Integer humidity;
    private Double windSpeed;
    private String description;

}
