package com.authservice.auth_service.dto;

import lombok.Data;

@Data
public class RegisterRequest {

    private String Name;
    private String email;
    private String password;

}
