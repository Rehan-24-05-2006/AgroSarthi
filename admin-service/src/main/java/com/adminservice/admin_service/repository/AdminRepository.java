package com.adminservice.admin_service.repository;

import com.adminservice.admin_service.entity.Farmers;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AdminRepository extends MongoRepository<Farmers, String> {

    Optional<Farmers> findByUserId(Long userId);
}
