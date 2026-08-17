package com.adminservice.admin_service.dto;

import lombok.Data;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
public class CitiList {
    private Map<String, List<UserInfo>> cityUsers = new HashMap<>();
}
