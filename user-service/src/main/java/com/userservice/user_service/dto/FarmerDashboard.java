package com.userservice.user_service.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FarmerDashboard {

    private String farmerName;
    private String city;
    private double temperature;

}
