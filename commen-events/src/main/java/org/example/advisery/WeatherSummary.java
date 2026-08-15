package org.example.advisery;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class WeatherSummary {

    private double averageTemperature;
    private double averageRainfall;

    private double expectedRainProbability;

}
