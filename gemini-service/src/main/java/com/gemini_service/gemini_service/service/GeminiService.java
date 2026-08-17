package com.gemini_service.gemini_service.service;

import com.gemini_service.gemini_service.producer.ProducerService;
import lombok.RequiredArgsConstructor;
import org.example.advisery.CropAdvisory;
import org.example.crop_recommendation.CropRecommendationResponse;
import org.example.geminiEvents.CropRecommendationRequest;
import org.example.geminiEvents.DetectionRequest;
import org.example.geminiEvents.DetectionResponse;
import org.example.geminiEvents.GeminiRequest;
import org.json.JSONObject;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class GeminiService {

    private final ProducerService producerService;

    //    @Value("${gemini.api-key}")
    //    private String apiKey;

    private final String apiKey = "AQ.Ab8RN6JvPHnBMNLbBHIJlDlObAZ7bhIxiVtaW_PkxZTJtp3unA";


    public DetectionResponse imageDetection(DetectionRequest request) {

        try {

            String url =
                    "https://generativelanguage.googleapis.com/v1beta/" +
                            "models/gemini-3.6-flash:generateContent?key=" +
                            apiKey;

            String prompt = """
                    Analyze this crop/plant image and detect the disease.
                    
                    Return ONLY valid JSON in exactly this format:
                    
                    {
                      "disease": "disease name",
                      "cause": "cause of disease",
                      "treatment": "treatment",
                      "prevention": "prevention methods"
                    }
                    
                    Rules:
                    - Detect the most likely crop disease.
                    - Explain the cause briefly.
                    - Give practical treatment.
                    - Give prevention methods.
                    - Return ONLY valid JSON.
                    - Do not return markdown.
                    - Do not return ```json.
                    - Do not add any extra text.
                    """;

            Map<String, Object> imageData =
                    Map.of("mime_type", "image/jpeg", "data", request.getImageBase64());

            Map<String, Object> textPart = Map.of("text", prompt);

            Map<String, Object> imagePart = Map.of("inline_data", imageData);

            Map<String, Object> content =
                    Map.of(
                            "parts",
                            List.of(textPart, imagePart)
                    );

            Map<String, Object> requestBody =
                    Map.of(
                            "contents",
                            List.of(content),

                            "generationConfig",
                            Map.of(
                                    "response_mime_type",
                                    "application/json"
                            )
                    );

            HttpHeaders headers = new HttpHeaders();

            headers.setContentType(MediaType.APPLICATION_JSON);


            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

            RestTemplate restTemplate = new RestTemplate();

            ResponseEntity<String> response =
                    restTemplate.postForEntity(
                            url,
                            entity,
                            String.class
                    );

            String responseBody = response.getBody();

            //            System.out.println(
            //                    "Gemini Response: " +
            //                            responseBody
            //            );

            JSONObject root = new JSONObject(responseBody);


            String aiResponse = root
                    .getJSONArray("candidates")
                    .getJSONObject(0)
                    .getJSONObject("content")
                    .getJSONArray("parts")
                    .getJSONObject(0)
                    .getString("text");


            //            System.out.println(
            //                    "AI JSON Response: " +
            //                            aiResponse
            //            );

            JSONObject result = new JSONObject(aiResponse);

            String disease = result.optString("disease", "Not available");

            String cause =
                    result.optString(
                            "cause",
                            "Not available"
                    );

            String treatment =
                    result.optString(
                            "treatment",
                            "Not available"
                    );

            String prevention =
                    result.optString(
                            "prevention",
                            "Not available"
                    );

            producerService.sendGeminiHiteCount(1L);

            return new DetectionResponse(
                    disease,
                    cause,
                    treatment,
                    prevention
            );


        } catch (Exception e) {

            System.out.println(
                    "Gemini Error: " +
                            e.getMessage()
            );

            e.printStackTrace();

            throw new RuntimeException(
                    "Gemini disease detection failed",
                    e
            );
        }
    }

    public CropAdvisory cropAdvisory(GeminiRequest request) {

        try {
            String url =
                    "https://generativelanguage.googleapis.com/v1beta/" +
                            "models/gemini-3.6-flash:generateContent?key=" +
                            apiKey;

            String prompt = """
                    You are an agricultural advisory expert.
                    
                    Create a 3-month crop treatment roadmap using the farmer,
                    crop and weather information below.
                    
                    Farmer/Crop Information:
                    Crop: %s
                    Sowing Date: %s
                    Location: %s
                    Land Area: %s
                    Soil Type: %s
                    Farming Type: %s
                    
                    Current Weather:
                    Temperature: %s °C
                    Humidity: %s %%
                    Rainfall: %s mm
                    Rain Probability: %s %%
                    
                    Create a complete roadmap for the next 3 months.
                    
                    Divide the roadmap into approximately 20-day tasks.
                    
                    For every task provide:
                    - dayFrom
                    - dayTo
                    - startDate
                    - endDate
                    - task
                    - fertilizer
                    - treatment
                    - temperature
                    - rainfall
                    - rainProbability
                    - completed
                    
                    Also provide weatherSummary containing:
                    - averageTemperature
                    - averageRainfall
                    - expectedRainProbability
                    
                    Rules:
                    - Use the crop, soil, land area and weather conditions.
                    - Fertilizer recommendations must consider the given land area.
                    - Give practical farming tasks.
                    - Give fertilizer timing and treatment information.
                    - Create approximately 20-day intervals.
                    - completed must always be false.
                    - startDate must be the sowing date.
                    - endDate must be approximately 3 months after sowing date.
                    - Return ONLY valid JSON.
                    - Do NOT return markdown.
                    - Do NOT return ```json.
                    - Do NOT add any explanation outside JSON.
                    
                    Return exactly this JSON structure:
                    
                    {
                      "cropName": "string",
                      "startDate": "YYYY-MM-DD",
                      "endDate": "YYYY-MM-DD",
                      "tasks": [
                        {
                          "dayFrom": 1,
                          "dayTo": 20,
                          "startDate": "YYYY-MM-DD",
                          "endDate": "YYYY-MM-DD",
                          "task": "string",
                          "fertilizer": "string",
                          "treatment": "string",
                          "temperature": 0,
                          "rainfall": 0,
                          "rainProbability": 0,
                          "completed": false
                        }
                      ],
                      "weatherSummary": {
                        "averageTemperature": 0,
                        "averageRainfall": 0,
                        "expectedRainProbability": 0
                      }
                    }
                    """.formatted(
                    request.getCropName(),
                    request.getSowingDate(),
                    request.getLocation(),
                    request.getLandArea(),
                    request.getSoilType(),
                    request.getFarmingType(),
                    request.getTemperature(),
                    request.getHumidity(),
                    request.getRainfall(),
                    request.getRainProbability()
            );

            Map<String, Object> textPart = Map.of("text", prompt);

            Map<String, Object> content =
                    Map.of(
                            "parts",
                            List.of(textPart)
                    );

            Map<String, Object> requestBody =
                    Map.of(
                            "contents",
                            List.of(content),

                            "generationConfig",
                            Map.of(
                                    "response_mime_type",
                                    "application/json"
                            )
                    );

            HttpHeaders headers = new HttpHeaders();

            headers.setContentType(
                    MediaType.APPLICATION_JSON
            );

            HttpEntity<Map<String, Object>> entity =
                    new HttpEntity<>(
                            requestBody,
                            headers
                    );

            RestTemplate restTemplate = new RestTemplate();

            ResponseEntity<String> response =
                    restTemplate.postForEntity(
                            url,
                            entity,
                            String.class
                    );
            producerService.sendGeminiHiteCount(1L);

            String responseBody =
                    response.getBody();

            JSONObject root =
                    new JSONObject(responseBody);

            String aiResponse =
                    root.getJSONArray("candidates")
                            .getJSONObject(0)
                            .getJSONObject("content")
                            .getJSONArray("parts")
                            .getJSONObject(0)
                            .getString("text");

            ObjectMapper objectMapper =
                    new ObjectMapper();

            objectMapper.registerModule(
                    new JavaTimeModule()
            );

            System.out.println(objectMapper.readValue(
                    aiResponse,
                    CropAdvisory.class
            ));

            return objectMapper.readValue(
                    aiResponse,
                    CropAdvisory.class
            );

        } catch (Exception e) {

            System.out.println(
                    "Gemini Advisory Error: "
                            + e.getMessage()
            );

            e.printStackTrace();

            throw new RuntimeException(
                    "Gemini crop advisory generation failed",
                    e
            );
        }
    }

    public CropRecommendationResponse generateCropRecommendation(CropRecommendationRequest request) {

        try {
            String url =
                    "https://generativelanguage.googleapis.com/v1beta/" +
                            "models/gemini-3.6-flash:generateContent?key=" +
                            apiKey;
            String prompt = """
                    You are an agricultural crop recommendation expert.
                    
                    Based on the farmer and weather information below,
                    recommend the most suitable crops.
                    
                    Farmer Information:
                    Location: %s
                    Land Area: %s
                    Soil Type: %s
                    Farming Type: %s
                    
                    Current Weather:
                    Temperature: %s °C
                    Humidity: %s %%
                    Rainfall: %s mm
                    Rain Probability: %s %%
                    
                    Recommend 3 to 5 suitable crops.
                    
                    For every crop provide:
                    - cropName
                    - suitabilityScore (0-100)
                    - reason
                    - waterRequirement
                    - durationDays
                    
                    Rules:
                    - Consider soil type.
                    - Consider location.
                    - Consider temperature.
                    - Consider humidity.
                    - Consider rainfall.
                    - Consider rain probability.
                    - Consider farming type.
                    - Consider land area.
                    - Do not recommend crops unsuitable for the given conditions.
                    - Return ONLY valid JSON.
                    - Do NOT return markdown.
                    - Do NOT return ```json.
                    
                    Return exactly this JSON structure:
                    
                    {
                      "recommendations": [
                        {
                          "cropName": "string",
                          "suitabilityScore": 0,
                          "reason": "string",
                          "waterRequirement": "string",
                          "durationDays": 0
                        }
                      ]
                    }
                    """.formatted(
                    request.getLocation(),
                    request.getLandArea(),
                    request.getSoilType(),
                    request.getFarmingType(),
                    request.getTemperature(),
                    request.getHumidity(),
                    request.getRainfall(),
                    request.getRainProbability()
            );

            Map<String, Object> textPart = Map.of("text", prompt);

            Map<String, Object> content =
                    Map.of(
                            "parts",
                            List.of(textPart)
                    );

            Map<String, Object> requestBody =
                    Map.of(
                            "contents",
                            List.of(content),
                            "generationConfig",
                            Map.of(
                                    "response_mime_type",
                                    "application/json"
                            )
                    );

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<Map<String, Object>> entity =
                    new HttpEntity<>(requestBody, headers);

            RestTemplate restTemplate = new RestTemplate();

            ResponseEntity<String> response =
                    restTemplate.postForEntity(
                            url,
                            entity,
                            String.class
                    );
            producerService.sendGeminiHiteCount(1L);

            JSONObject root = new JSONObject(response.getBody());

            String aiResponse =
                    root.getJSONArray("candidates")
                            .getJSONObject(0)
                            .getJSONObject("content")
                            .getJSONArray("parts")
                            .getJSONObject(0)
                            .getString("text");

            ObjectMapper objectMapper = new ObjectMapper();

            CropRecommendationResponse result =
                    objectMapper.readValue(
                            aiResponse,
                            CropRecommendationResponse.class
                    );

            return result;

        } catch (Exception e) {

            System.out.println(
                    "Gemini Crop Recommendation Error: -> GeminiService.java"
                            + e.getMessage()
            );

            e.printStackTrace();

            throw new RuntimeException(
                    "Gemini crop recommendation generation failed",
                    e
            );
        }
    }
}
