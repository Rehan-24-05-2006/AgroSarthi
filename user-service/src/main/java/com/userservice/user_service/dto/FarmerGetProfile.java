package com.userservice.user_service.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FarmerGetProfile {


    private String location;

    private String landArea;

    private String soilType;

    private String farmingType;

}
