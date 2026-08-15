package org.example.geminiEvents;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GeminiRequest {

    private String cropName;

    private LocalDate sowingDate;

    private String location;

    private String landArea;

    private String soilType;

    private String farmingType;

    private double temperature;

    private double humidity;

    private double rainfall;

    private double rainProbability;

}