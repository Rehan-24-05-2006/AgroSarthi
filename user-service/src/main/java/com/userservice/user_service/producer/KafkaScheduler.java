package com.userservice.user_service.producer;

import com.userservice.user_service.entity.CityList;
import com.userservice.user_service.repository.UserCityRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class KafkaScheduler {

    private final KafkaProducerService kafkaProducer;
    private final UserCityRepository cityRepository;

    @Scheduled(cron = "0 0 8 * * *")
    public void checkWeather() {

        CityList cities = cityRepository.findById("cityId12345678").orElse(null);

        if(cities != null){
            kafkaProducer.sendRainAlertEvent(cities.getCityEmails());
            log.info("City email data sent to Kafka");
        }else{
            log.info("Cities data not found");
        }
        System.out.println("this is : -> KafkaScheduler.java");
    }
}