package org.example.adminEvents;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FarmerData {

    private Long userId;
    private String location;
    private String landArea;
    private String soilType;
    private String farmingType;

}
