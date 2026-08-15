package org.example.userEvents;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FarmerProfileEvent {

    private String farmerId;

    private String location;

    private String landArea;

    private String soilType;

    private String farmingType;

}
