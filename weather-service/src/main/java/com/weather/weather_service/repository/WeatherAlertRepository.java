package com.weather.weather_service.repository;

import com.weather.weather_service.entity.WeatherAlert;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WeatherAlertRepository extends MongoRepository<WeatherAlert, String> {

    List<WeatherAlert> findByCity(String city);
}
