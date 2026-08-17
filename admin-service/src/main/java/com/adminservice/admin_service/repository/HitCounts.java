package com.adminservice.admin_service.repository;

import com.adminservice.admin_service.entity.HitCountGeminiORWeather;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HitCounts extends MongoRepository<HitCountGeminiORWeather, String> {
}
