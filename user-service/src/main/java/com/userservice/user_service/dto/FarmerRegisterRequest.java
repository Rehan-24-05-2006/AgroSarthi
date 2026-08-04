package com.userservice.user_service.dto;

import lombok.Data;

@Data
public class FarmerRegisterRequest {

    private String location;

    private String landArea;

    private String soilType;

    private String farmingType;

}
