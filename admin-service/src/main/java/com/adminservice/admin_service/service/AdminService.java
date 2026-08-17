package com.adminservice.admin_service.service;

import com.adminservice.admin_service.dto.CitiList;
import com.adminservice.admin_service.dto.UserInfo;
import com.adminservice.admin_service.entity.Notification;
import com.adminservice.admin_service.entity.Farmers;
import com.adminservice.admin_service.producer.KafkaProducerService;
import com.adminservice.admin_service.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.adminEvents.FarmerData;
import org.example.adminEvents.UsersData;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminService {

    private final AdminRepository adminRepository;
    private final KafkaProducerService producerService;

    public List<Farmers> getAllFarmers() {
        return adminRepository.findAll();
    }

    // User Save
    public void userSave(UsersData user) {

        Farmers farmers = new Farmers();
        farmers.setFarmerName(user.getName());
        farmers.setEmail(user.getEmail());
        farmers.setUserId(user.getUserId());

        adminRepository.save(farmers);
        log.info("Save Successfully Done !");
    }

    // Save Farmers
    public void farmersSave(FarmerData farmer) {
        Farmers dto = adminRepository.findByUserId(farmer.getUserId()).orElse(null);
        if (dto == null) {
            throw new RuntimeException("Farmer Not Found : -> AdminService.java");
        }
        dto.setLocation(farmer.getLocation());
        dto.setFarmingType(farmer.getFarmingType());
        dto.setLandArea(farmer.getLandArea());
        dto.setSoilType(farmer.getSoilType());
        adminRepository.save(dto);
        log.info("Farmer Completely save Successfully done it");
    }


    public CitiList getCityUsers() {

        List<Farmers> farmers = adminRepository.findAll();

        Map<String, List<UserInfo>> cityUsers = farmers.stream()
                .filter(f -> f.getLocation() != null)
                .collect(Collectors.groupingBy(
                        Farmers::getLocation,
                        Collectors.mapping(
                                f -> new UserInfo(
                                        f.getFarmerName(),
                                        f.getEmail()
                                ),
                                Collectors.toList()
                        )
                ));

        CitiList cityList = new CitiList();
        cityList.setCityUsers(cityUsers);

        return cityList;
    }

    public Boolean deleteFarmer(Long userId) {
        producerService.sendDeleteUserAndFarmer(userId);
        return true;
    }
}
