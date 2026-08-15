package com.adviseryservice.advisory_service.controller;

import com.adviseryservice.advisory_service.dto.AdviceRequest;
import com.adviseryservice.advisory_service.dto.GetRootMapAndTaskCount;
import com.adviseryservice.advisory_service.entity.CropAdvisoryEntity;
import com.adviseryservice.advisory_service.service.AdviceService;
import lombok.RequiredArgsConstructor;
import org.example.advisery.CropAdvisory;
import org.example.advisery.TreatmentTask;
import org.example.crop_recommendation.CropRecommendationResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/advise")
public class AdviserController {

    private final AdviceService adviceService;

    @PostMapping("/crop")
    public ResponseEntity<CropAdvisory> cropAdvisory(
            @RequestHeader("X-User-Id") Long userId,
            @RequestBody AdviceRequest request) {
        return ResponseEntity.ok(adviceService.cropRootMapAdvice(userId, request));
    }

    @PostMapping("/task-complete/{rootMapId}")
    public ResponseEntity<Boolean> taskCompleted(
            @RequestHeader("X-User-Email") String email,
            @PathVariable String rootMapId) {
        return ResponseEntity.ok(adviceService.taskCompleted(rootMapId, email));
    }

    @GetMapping("/get-rootmap-data")
    public ResponseEntity<GetRootMapAndTaskCount> GetTaskDetails(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(adviceService.getTaskDetails(userId));
    }

    @GetMapping("/next-task")
    public ResponseEntity<TreatmentTask> getNextTask(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(adviceService.getNextTask(userId));
    }

    @GetMapping("/crop-recommendation")
    public ResponseEntity<CropRecommendationResponse> cropRecommendation(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(adviceService.cropRecommendation(userId));
    }

    @GetMapping("/all/get-rootmaps")
    public ResponseEntity<List<CropAdvisoryEntity>> getAllRootMaps(@RequestHeader("X-User-Id") Long userId) {
        return ResponseEntity.ok(adviceService.getAllRootMaps(userId));
    }

    @GetMapping("/get-rootmap/{rootMapId}")
    public ResponseEntity<CropAdvisoryEntity> getRootMap(@PathVariable String rootMapId ) {
        return ResponseEntity.ok(adviceService.getRootMap(rootMapId));
    }

    @GetMapping
    public String test() {
        return "advisory-service run!";
    }
}
