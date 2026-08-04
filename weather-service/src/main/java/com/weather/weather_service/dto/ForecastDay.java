package com.weather.weather_service.dto;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ForecastDay {

    private String date;
    private Double minTemp;
    private Double maxTemp;
    private Integer humidity;
    private String description;

}