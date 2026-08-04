package com.userservice.user_service.repository;

import com.userservice.user_service.entity.CityList;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface UserCityRepository extends MongoRepository<CityList, String> {
}
