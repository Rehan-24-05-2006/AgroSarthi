package com.adminservice.admin_service.entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "ai_service_hit_counts")
public class HitCountGeminiORWeather {

    @Id
    private String id = "hit@12345678";

    private Long weather;
    private Long gemini;
}
