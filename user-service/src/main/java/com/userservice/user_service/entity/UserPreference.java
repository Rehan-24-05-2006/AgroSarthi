package com.userservice.user_service.entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "farmer_notification_allows")
public class UserPreference {

    @Id
    private Long id;

    private Long userId;

    private Boolean emailNotification;

    private Boolean smsNotification;

    private Boolean weatherAlert;

    private Boolean cropAlert;

}
