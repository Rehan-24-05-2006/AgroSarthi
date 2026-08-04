package com.userservice.user_service.producer;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.userEvents.TemperatureAlertEvent;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class KafkaProducerService {

    private final KafkaTemplate<String,Object> kafkaTemplate;

    public void sendRainAlertEvent(Map<String,List<String>> cityEmails){

        TemperatureAlertEvent event = new TemperatureAlertEvent();

        event.setCityEmails(cityEmails);

        kafkaTemplate.send("rain-alert-weather", event)
                .whenComplete((result, ex) -> {
                    if(ex != null){
                        log.error("Failed to send event : {}", ex.getMessage());
                    }else{
                        log.info("Rain alert event sent successfully");
                    }
                });
    }

}