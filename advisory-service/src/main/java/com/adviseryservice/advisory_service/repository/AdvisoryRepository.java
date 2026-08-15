package com.adviseryservice.advisory_service.repository;

import com.adviseryservice.advisory_service.entity.CropAdvisoryEntity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AdvisoryRepository extends MongoRepository<CropAdvisoryEntity, String> {

    CropAdvisoryEntity findByUserId(Long userId);

    List<CropAdvisoryEntity> findAllByUserId(Long userId);
}
