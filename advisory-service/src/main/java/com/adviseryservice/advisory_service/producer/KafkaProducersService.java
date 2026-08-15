package com.adviseryservice.advisory_service.producer;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.example.notificationEvents.TaskCompletedAlert;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class KafkaProducersService {

    private final KafkaTemplate<String,Object> kafkaTemplate;

    public void sendAlertTaskComplete(String email, String task){

        TaskCompletedAlert event = new TaskCompletedAlert(email, task);

        kafkaTemplate.send("task-complete-event", event)
                .whenComplete((result, ex) -> {
                    if(ex != null){
                        log.error("Failed to send event : {}", ex.getMessage());
                    }else{
                        log.info("Task Complete alert event sent successfully");
                    }
                });
    }

}
