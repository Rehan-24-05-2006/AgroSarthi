package com.adviseryservice.advisory_service.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetRootMapAndTaskCount {

    private int totalRootMap;
    private int totalTask;
    private int completedTask;
    private int incompletedTask;
}
