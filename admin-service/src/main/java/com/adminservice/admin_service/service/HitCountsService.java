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
        dto.setGemini(dto.getGemini());
        hitCountsRepository.save(dto);
    }

    public void geminiHitCountSave(GeminiHite geminiHite) {
        HitCountGeminiORWeather dto = hitCountsRepository.findById("hit@12345678").orElseGet(HitCountGeminiORWeather::new);
        dto.setGemini(dto.getGemini() + geminiHite.getHits());
        dto.setWeather(dto.getWeather());
        hitCountsRepository.save(dto);
    }

    public HitCountGeminiORWeather getApiHit() {

        HitCountGeminiORWeather dto =
                hitCountsRepository.findById("hit@12345678").orElseGet(HitCountGeminiORWeather::new);

        System.out.println("Gemini count : " + dto.getGemini());
        System.out.println("Gemini ID : " + dto.getId());
        System.out.println("Weather count : " + dto.getWeather());

        return dto;
    }
}
