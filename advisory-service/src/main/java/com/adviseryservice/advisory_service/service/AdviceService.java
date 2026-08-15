package com.adviseryservice.advisory_service.service;

import com.adviseryservice.advisory_service.client.GeminiClient;
import com.adviseryservice.advisory_service.client.UserClient;
import com.adviseryservice.advisory_service.client.WeatherClient;
import com.adviseryservice.advisory_service.dto.AdviceRequest;
import com.adviseryservice.advisory_service.dto.GetRootMapAndTaskCount;
import com.adviseryservice.advisory_service.entity.CropAdvisoryEntity;
import com.adviseryservice.advisory_service.producer.KafkaProducersService;
import com.adviseryservice.advisory_service.repository.AdvisoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.advisery.CropAdvisory;
import org.example.advisery.TreatmentTask;
import org.example.crop_recommendation.CropRecommendationResponse;
import org.example.geminiEvents.CropRecommendationRequest;
import org.example.geminiEvents.GeminiRequest;
import org.example.userEvents.FarmerProfileEvent;
import org.example.weather.WeatherResponse;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class AdviceService {

    private final UserClient userClient;
    private final WeatherClient weatherClient;
    private final GeminiClient geminiClient;

    private final AdvisoryRepository repository;
    private final KafkaProducersService producersService;

    public CropAdvisory cropRootMapAdvice(Long userId, AdviceRequest request) {

        FarmerProfileEvent farmerProfile = userClient.getFarmerProfile(userId);
        WeatherResponse weatherResponse = weatherClient.getWeatherResponse(farmerProfile.getLocation());

        GeminiRequest geminiRequest = new GeminiRequest(
                request.getCropName(),
                request.getCurrentDate(),
                farmerProfile.getLocation(),
                farmerProfile.getLandArea(),
                farmerProfile.getSoilType(),
                farmerProfile.getFarmingType(),
                weatherResponse.getTemperature(),
                weatherResponse.getHumidity(),
                weatherResponse.getRainfall(),
                weatherResponse.getRainProbability()
        );

        CropAdvisory cropAdvisory = geminiClient.cropAdvisory(geminiRequest);
        cropAdvisory.setFarmerId(farmerProfile.getFarmerId());

        CropAdvisoryEntity dto = new CropAdvisoryEntity();
        dto.setFarmerId(cropAdvisory.getFarmerId());
        dto.setUserId(userId);
        dto.setCropName(cropAdvisory.getCropName());
        dto.setTasks(cropAdvisory.getTasks());
        dto.setStartDate(cropAdvisory.getStartDate());
        dto.setEndDate(cropAdvisory.getEndDate());
        dto.setWeatherSummary(cropAdvisory.getWeatherSummary());

        repository.save(dto);
        log.info("Save Successfully Completed");
        return cropAdvisory;
    }

    public Boolean taskCompleted(String rootMapId, String email) {
        CropAdvisoryEntity rootmap = repository.findById(rootMapId).orElse(null);

        if (rootmap == null) {
            throw new RuntimeException("Not Found CropAdvisoryEntity : -> CropAdvisoryEntity.java");
        }
        for (TreatmentTask task1 : rootmap.getTasks()) {

            if (!task1.isCompleted()) {
                task1.setCompleted(true);
                producersService.sendAlertTaskComplete(email, task1.getTask());
                break;
            }
        }
        repository.save(rootmap);
        return true;
    }


    public GetRootMapAndTaskCount getTaskDetails(Long userId) {
        List<CropAdvisoryEntity> rootmap = repository.findAllByUserId(userId);

        int completeTask = 0;
        int incompleteTask = 0;
        int totalRootMap = rootmap.size();
        int totalTask = 0;

        for (CropAdvisoryEntity cropAdvisory : rootmap) {

            for (TreatmentTask task : cropAdvisory.getTasks()) {
                totalTask++;
                if (task.isCompleted()) {
                    completeTask++;
                } else {
                    incompleteTask++;
                }
            }
        }

        return new GetRootMapAndTaskCount(
                totalRootMap,
                totalTask,
                completeTask,
                incompleteTask
        );
    }

    public TreatmentTask getNextTask(Long userId) {
        List<CropAdvisoryEntity> rootmaps = repository.findAllByUserId(userId);

        for (CropAdvisoryEntity rootmap : rootmaps) {
            for (TreatmentTask task : rootmap.getTasks()) {

                if (!task.isCompleted()) {
                    return task;
                }
            }
        }

        return null;
    }

    public CropRecommendationResponse cropRecommendation(Long userId) {

        FarmerProfileEvent farmerProfile = userClient.getFarmerProfile(userId);
        WeatherResponse weatherResponse = weatherClient.getWeatherResponse(farmerProfile.getLocation());

        CropRecommendationRequest request =
                new CropRecommendationRequest(
                        farmerProfile.getLocation(),
                        farmerProfile.getLandArea(),
                        farmerProfile.getSoilType(),
                        farmerProfile.getFarmingType(),
                        weatherResponse.getTemperature(),
                        weatherResponse.getHumidity(),
                        weatherResponse.getRainfall(),
                        weatherResponse.getRainProbability()
                );

        return geminiClient.generateCropRecommendation(request);
    }

    public List<CropAdvisoryEntity> getAllRootMaps(Long userId) {
        return repository.findAllByUserId(userId);
    }

    public CropAdvisoryEntity getRootMap(String rootMapId) {
        CropAdvisoryEntity cropAdvisory = repository.findById(rootMapId).orElse(null);
        if (cropAdvisory == null) {
            throw new RuntimeException("Not Fount Root Map : -> AdviceService.java");
        }
        return cropAdvisory;
    }
}
