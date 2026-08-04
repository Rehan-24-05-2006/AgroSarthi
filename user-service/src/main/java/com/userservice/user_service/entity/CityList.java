package com.userservice.user_service.entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.*;

@Data
@Document(collection = "users_cities")
public class CityList {

    @Id
    private String id = "cityId12345678";

    private Map<String, List<String>> cityEmails = new HashMap<>();

}
