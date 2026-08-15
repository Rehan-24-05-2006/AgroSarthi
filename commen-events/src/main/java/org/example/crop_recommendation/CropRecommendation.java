package org.example.crop_recommendation;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
class CropRecommendation {

    public String cropName;
    public int suitabilityScore;
    public String reason;
    public String waterRequirement;
    public int durationDays;

}
