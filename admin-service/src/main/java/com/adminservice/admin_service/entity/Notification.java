package com.adminservice.admin_service.entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "admin_notifications")
public class Notification {

    @Id
    private String id;

    private String subject;

    private String message;

}
