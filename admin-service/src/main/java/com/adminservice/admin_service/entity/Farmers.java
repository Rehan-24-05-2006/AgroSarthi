package com.adminservice.admin_service.entity;

import  lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "all_farmers")
public class Farmers {

    @Id
    private String id;
    private Long userId;
    private String farmerName;
    private String email;

    private String location;
    private String landArea;
    private String soilType;
    private String farmingType;

}
