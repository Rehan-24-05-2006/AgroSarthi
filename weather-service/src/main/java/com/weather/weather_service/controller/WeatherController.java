package com.weather.weather_service.controller;


import com.weather.weather_service.dto.ApiResponse;
import com.weather.weather_service.dto.CurrentWeatherResponse;
import com.weather.weather_service.dto.ForecastResponse;
import com.weather.weather_service.service.WeatherService;
import lombok.RequiredArgsConstructor;
import org.example.weather.WeatherResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/weather")
@RequiredArgsConstructor
public class WeatherController {

    private final WeatherService weatherService;

    @GetMapping("/current")
    public ResponseEntity<ApiResponse<CurrentWeatherResponse>> getCurrentWeather(@RequestParam String city) {

        CurrentWeatherResponse response = weatherService.getCurrentWeather(city);

        ApiResponse<CurrentWeatherResponse> apiResponse = ApiResponse.<CurrentWeatherResponse>builder()
                        .success(true)
                        .message("Weather fetched successfully")
                        .data(response)
                        .build();

        return ResponseEntity.ok(apiResponse);
    }

    @GetMapping("/forecast")
    public ResponseEntity<ApiResponse<ForecastResponse>> getForecast(@RequestParam String city) {

        return ResponseEntity.ok(ApiResponse.<ForecastResponse>builder()
                .success(true)
                .message("Forecast fetched successfully")
                .data(weatherService.getForecast(city))
                .build()
        );

    }

    @GetMapping("/location")
    public ResponseEntity<?> getWeatherByLocation(
            @RequestParam Double lat,
            @RequestParam Double lon) {
        return ResponseEntity.ok(
                weatherService.getWeatherByLocation(lat, lon));
    }

    @GetMapping("/history")
    public ResponseEntity<?> getHistory(@RequestParam String city) {
        return ResponseEntity.ok(
                weatherService.getHistory(city));
    }

    @GetMapping("/alerts")
    public ResponseEntity<?> getAlerts(@RequestParam String city) {
        return ResponseEntity.ok(
                weatherService.getAlerts(city));
    }

    @PostMapping("/decision-weather")
    public ResponseEntity<WeatherResponse> getWeatherResponse(@RequestBody String city) {
       return ResponseEntity.ok(weatherService.getWeatherResponse(city));
    }

}