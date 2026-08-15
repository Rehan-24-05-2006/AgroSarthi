package com.adviseryservice.advisory_service.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdviceRequest {

    private String cropName;
    private LocalDate currentDate;

}
