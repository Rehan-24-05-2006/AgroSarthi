package org.example.weather;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class WeatherResponse {

    private double temperature;

    private double humidity;

    private double rainfall;

    private double rainProbability;

}
