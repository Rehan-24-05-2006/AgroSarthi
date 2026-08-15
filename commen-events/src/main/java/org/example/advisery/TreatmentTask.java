package org.example.advisery;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TreatmentTask {

    private int dayFrom;
    private int dayTo;

    private LocalDate startDate;
    private LocalDate endDate;

    private String task;
    private String fertilizer;
    private String treatment;

    private double temperature;
    private double rainfall;
    private double rainProbability;

    private boolean completed;
}
