package com.adviseryservice.advisory_service.entity;

import lombok.Data;
import org.example.advisery.TreatmentTask;
import org.example.advisery.WeatherSummary;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;
import java.util.List;

@Data
@Document(collection = "advisory_rootMap")
public class CropAdvisoryEntity {

    @Id
    private String id;

    private Long userId;
    private String farmerId;
    private String cropName;
    private LocalDate startDate;
    private LocalDate endDate;

    private List<TreatmentTask> tasks;

    private WeatherSummary weatherSummary;

}
