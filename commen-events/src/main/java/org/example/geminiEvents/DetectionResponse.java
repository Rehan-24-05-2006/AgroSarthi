package org.example.geminiEvents;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DetectionResponse {

    private String disease;
    private String cause;
    private String treatment;
    private String prevention;

}
