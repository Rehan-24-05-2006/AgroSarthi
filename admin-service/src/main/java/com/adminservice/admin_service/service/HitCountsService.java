package com.adminservice.admin_service.service;

import com.adminservice.admin_service.entity.HitCountGeminiORWeather;
import com.adminservice.admin_service.repository.HitCounts;
import lombok.RequiredArgsConstructor;
import org.example.adminEvents.GeminiHite;
import org.example.adminEvents.WeatherHite;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class HitCountsService {

    private final HitCounts hitCountsRepository;


    public void weatherHiteCuntSave(WeatherHite weatherHite) {
        HitCountGeminiORWeather dto = hitCountsRepository.findById("hit@12345678").orElseGet(HitCountGeminiORWeather::new);
        dto.setWeather(dto.getWeather() + weatherHite.getHits());
        hitCountsRepository.save(dto);
    }

    public void geminiHitCountSave(GeminiHite geminiHite) {
        HitCountGeminiORWeather dto = hitCountsRepository.findById("hit@12345678").orElseGet(HitCountGeminiORWeather::new);
        dto.setGemini(dto.getGemini() + geminiHite.getHits());
        hitCountsRepository.save(dto);
    }

    public HitCountGeminiORWeather getApiHit() {
        HitCountGeminiORWeather hit = hitCountsRepository.findById("hit@12345678").orElse(null);
        if (hit == null) {
            HitCountGeminiORWeather dto = new HitCountGeminiORWeather();
            dto.setGemini(null);
            dto.setWeather(null);
            return dto;
        }
        return hit;
    }
}
