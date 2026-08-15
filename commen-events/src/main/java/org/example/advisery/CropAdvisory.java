package org.example.advisery;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CropAdvisory {

    private String farmerId;
    private String cropName;
    private LocalDate startDate;
    private LocalDate endDate;

    private List<TreatmentTask> tasks;

    private WeatherSummary weatherSummary;
}