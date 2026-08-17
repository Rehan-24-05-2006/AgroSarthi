package com.userservice.user_service.service;

import com.userservice.user_service.client.AuthClient;
import com.userservice.user_service.client.WeatherClient;
import com.userservice.user_service.dto.FarmerDashboard;
import com.userservice.user_service.dto.FarmerGetProfile;
import com.userservice.user_service.dto.FarmerRegisterRequest;
import com.userservice.user_service.entity.CityList;
import com.userservice.user_service.entity.FarmerProfile;
import com.userservice.user_service.producer.KafkaProducerService;
import com.userservice.user_service.repository.UserCityRepository;
import com.userservice.user_service.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.auth.FarmerName;
import org.example.userEvents.FarmerProfileEvent;
import org.example.weather.WeatherResponse;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Optional;


@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final UserCityRepository cityRepository;
    private final KafkaProducerService producerService;

    private final WeatherClient weatherClient;
    private final AuthClient authClient;


    public FarmerProfile getFarmerProfileByUserId(Long userId) {

        FarmerProfile profile = userRepository.findByUserId(userId).orElse(null);
        if (profile == null) {
            throw new RuntimeException("Farmer Profile not found : -> UserService.java");
        }
        return profile;
    }

    // save Farmer details
    public Boolean saveFarmerDetails(Long userId, String userEmail, FarmerRegisterRequest request) {

        FarmerProfile profile = userRepository.findByUserId(userId).orElse(null);

        if (profile == null) {
            FarmerProfile dto = new FarmerProfile();

            dto.setUserId(userId);
            dto.setFarmingType(request.getFarmingType());
            dto.setLocation(request.getLocation());
            dto.setLandArea(request.getLandArea());
            dto.setSoilType(request.getSoilType());
            log.info("New Save Farmer Profile");

            try {
                CityList city = cityRepository.findById("cityId12345678").orElseGet(CityList::new);
                String location = request.getLocation().trim();
                city.getCityEmails().computeIfAbsent(location, k -> new ArrayList<>()).add(userEmail);
                cityRepository.save(city);
            } catch (Exception e) {
                log.error("Failed to save city email mapping", e);
            }

            producerService.saveFarmerInsideAdmin(userId, dto.getLocation(), dto.getLandArea(), dto.getSoilType(), dto.getFarmingType());
            userRepository.save(dto);
            return true;
        }

        profile.setSoilType(request.getSoilType());
        profile.setLocation(request.getLocation());
        profile.setFarmingType(request.getFarmingType());
        profile.setLandArea(request.getLandArea());

        userRepository.save(profile);
        return true;
    }

    // Get Farmer Profile
    public FarmerGetProfile getFarmerProfile(Long userId) {
        FarmerProfile userProfile = userRepository.findByUserId(userId).orElse(null);

        if (userProfile == null) {
            log.error("Farmer Profile Not found");
            throw new RuntimeException("Farmer Profile Not found : ->  UserService.java");
        }

        return new FarmerGetProfile(
                userProfile.getLocation(),
                userProfile.getLandArea(),
                userProfile.getSoilType(),
                userProfile.getFarmingType()
        );
    }

    public Boolean removeFarmerProfile(Long userId) {
        FarmerProfile profile = getFarmerProfileByUserId(userId);
        userRepository.deleteById(profile.getId());
        return true;
    }

    public FarmerProfileEvent farmerProfile(Long userId) {
        FarmerProfile userProfile = userRepository.findByUserId(userId).orElse(null);

        if (userProfile == null) {
            log.error("Farmer Profile Not found");
            throw new RuntimeException("Farmer Profile Not found : ->  UserService.java");
        }

        return new FarmerProfileEvent(
                userProfile.getId(),
                userProfile.getLocation(),
                userProfile.getLandArea(),
                userProfile.getSoilType(),
                userProfile.getFarmingType()
        );
    }

    public FarmerDashboard farmerDashboard(Long userId) {
        FarmerProfile userProfile = userRepository.findByUserId(userId).orElse(null);
        if (userProfile == null) {
            throw new RuntimeException("Farmer Not found : -> UserService");
        }
        FarmerDashboard farmer = new FarmerDashboard();
        farmer.setCity(userProfile.getLocation());

        FarmerName farmerName = authClient.postFarmerName(userId);
        farmer.setFarmerName(farmerName.getName());

        WeatherResponse weatherResponse = weatherClient.getWeatherResponse(userProfile.getLocation());
        farmer.setTemperature(weatherResponse.getTemperature());

        return farmer;
    }

    public void deleteFarmer(Long userId) {
        boolean exit = userRepository.existsByUserId(userId);
        if (exit) userRepository.deleteByUserId(userId);
    }
}
