package org.example.notificationEvents;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RainAlertEvent {

    private String city;
    private List<String> emails;
    private double rainProbability;
    private String message;

}
