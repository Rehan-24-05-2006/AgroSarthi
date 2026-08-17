package com.weather.weather_service.service;


import com.fasterxml.jackson.databind.JsonNode;
import com.weather.weather_service.dto.*;
import com.weather.weather_service.entity.WeatherAlert;
import com.weather.weather_service.entity.WeatherHistory;
import com.weather.weather_service.producer.KafkaProducerService;
import com.weather.weather_service.repository.WeatherAlertRepository;
import com.weather.weather_service.repository.WeatherHistoryRepository;

import lombok.RequiredArgsConstructor;

import org.example.weather.WeatherResponse;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;


@Service
@RequiredArgsConstructor
public class WeatherService {

    private final RestTemplate restTemplate;
    private final WeatherHistoryRepository weatherHistoryRepository;
    private final WeatherAlertRepository weatherAlertRepository;
    private final KafkaProducerService producerService;

    @Value("${weather.api.key}")
    private String apiKey;

    @Value("${weather.api.base-url}")
    private String baseUrl;

    // Current Weather
    public CurrentWeatherResponse getCurrentWeather(String city) {

        String url = baseUrl + "/weather?q=" + city + "&appid=" + apiKey + "&units=metric";

        String response = restTemplate.getForObject(url, String.class);

        JSONObject json = new JSONObject(response);
        Double temperature = json.getJSONObject("main").getDouble("temp");
        Integer humidity = json.getJSONObject("main").getInt("humidity");
        Double windSpeed = json.getJSONObject("wind").getDouble("speed");
        String description = json.getJSONArray("weather").getJSONObject(0).getString("description");

        // Save MongoDB History
        WeatherHistory history = new WeatherHistory();
        history.setCity(city);
        history.setTemperature(temperature);
        history.setHumidity(humidity);
        history.setWindSpeed(windSpeed);
        history.setDescription(description);
        history.setFetchedAt(LocalDateTime.now());

        weatherHistoryRepository.save(history);
        producerService.sendWeatherHiteCount(1L);

        return CurrentWeatherResponse.builder()
                .city(city)
                .temperature(temperature)
                .humidity(humidity)
                .windSpeed(windSpeed)
                .description(description)
                .fetchedAt(LocalDateTime.now())
                .build();

    }

    // Forecast Weather
    public ForecastResponse getForecast(String city) {

        String url =
                baseUrl + "/forecast?q=" + city + "&appid=" + apiKey + "&units=metric";

        String response = restTemplate.getForObject(url, String.class);

        JSONObject json = new JSONObject(response);
        producerService.sendWeatherHiteCount(1L);

        return ForecastResponse.builder()
                .city(city)
                .forecast(List.of())
                .build();
    }

    // Weather By Latitude Longitude
    public LocationWeatherResponse getWeatherByLocation(Double lat, Double lon) {

        String url = baseUrl + "/weather?lat=" + lat + "&lon=" + lon + "&appid=" + apiKey + "&units=metric";

        String response = restTemplate.getForObject(url, String.class);

        JSONObject json = new JSONObject(response);
        producerService.sendWeatherHiteCount(1L);

        return LocationWeatherResponse.builder()
                .latitude(lat)
                .longitude(lon)
                .city(json.getString("name"))
                .temperature(json.getJSONObject("main").getDouble("temp"))
                .humidity(json.getJSONObject("main").getInt("humidity"))
                .windSpeed(json.getJSONObject("wind").getDouble("speed"))
                .description(json.getJSONArray("weather").getJSONObject(0).getString("description"))
                .build();
    }


    // Weather History
    public List<WeatherHistory> getHistory(String city) {
        return weatherHistoryRepository.findByCity(city);
    }


    // Weather Alerts
    public List<WeatherAlertResponse> getAlerts(String city) {

        List<WeatherAlert> alerts = weatherAlertRepository.findByCity(city);

        return alerts.stream()
                .map(alert -> WeatherAlertResponse.builder()
                        .city(alert.getCity())
                        .alertType(alert.getAlertType())
                        .message(alert.getMessage())
                        .createdAt(alert.getCreatedAt())
                        .build()
                ).toList();
    }

    public double getRainProbability(String city) {
        String url = "https://api.openweathermap.org/data/2.5/forecast?q=" + city + "&appid=" + apiKey + "&units=metric";

        Map<String, Object> response = restTemplate.getForObject(url, Map.class);

        List<Map<String, Object>> list = (List<Map<String, Object>>) response.get("list");

        Map<String, Object> first = list.get(0);

        double pop = ((Number) first.get("pop")).doubleValue();
        producerService.sendWeatherHiteCount(1L);
        return pop * 100;
    }


    public WeatherResponse getWeatherResponse(String city) {

        String currentUrl = baseUrl
                + "/weather?q=" + city
                + "&appid=" + apiKey
                + "&units=metric";

        String forecastUrl = baseUrl
                + "/forecast?q=" + city
                + "&appid=" + apiKey
                + "&units=metric";

        JsonNode current = restTemplate.getForObject(
                currentUrl,
                JsonNode.class
        );

        JsonNode forecast = restTemplate.getForObject(
                forecastUrl,
                JsonNode.class
        );

        WeatherResponse response = new WeatherResponse();

        // Current temperature
        response.setTemperature(
                current.path("main").path("temp").asDouble()
        );

        // Current humidity
        response.setHumidity(
                current.path("main").path("humidity").asDouble()
        );

        // Current rainfall
        double rainfall = 0;

        if (current.has("rain")) {
            rainfall = current.path("rain")
                    .path("1h")
                    .asDouble(0);
        }

        response.setRainfall(rainfall);

        // Forecast rain probability
        double rainProbability = 0;

        if (forecast.has("list")) {

            for (JsonNode item : forecast.path("list")) {

                double probability = item
                        .path("pop")
                        .asDouble(0);

                rainProbability = Math.max(
                        rainProbability,
                        probability
                );
            }
        }

        response.setRainProbability(
                rainProbability * 100
        );
        producerService.sendWeatherHiteCount(1L);
        return response;
    }
}