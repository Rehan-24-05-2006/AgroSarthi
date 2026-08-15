package org.example.geminiEvents;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DetectionRequestEvent {

    private String imageBase64;
    private String description;

}
