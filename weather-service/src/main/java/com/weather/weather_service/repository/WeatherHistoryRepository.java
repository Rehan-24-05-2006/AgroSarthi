package com.weather.weather_service.repository;

import com.weather.weather_service.entity.WeatherHistory;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WeatherHistoryRepository extends MongoRepository<WeatherHistory, String> {

    List<WeatherHistory> findByCity(String city);

}
