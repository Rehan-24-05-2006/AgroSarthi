package com.userservice.user_service.entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.annotation.Collation;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "farmer_profile_data")
public class FarmerProfile {

    @Id
    private String id;

    private Long userId;

    private String location;

    private String landArea;

    private String soilType;

    private String farmingType;

}
