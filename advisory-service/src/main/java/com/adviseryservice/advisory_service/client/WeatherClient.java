package com.adviseryservice.advisory_service.client;

import org.example.weather.WeatherResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "weather-service")
public interface WeatherClient {

    @PostMapping("/weather/decision-weather")
    WeatherResponse getWeatherResponse(@RequestBody String city);

}
