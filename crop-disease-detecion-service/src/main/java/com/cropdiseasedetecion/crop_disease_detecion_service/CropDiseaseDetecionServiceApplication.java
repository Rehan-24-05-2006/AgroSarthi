package com.cropdiseasedetecion.crop_disease_detecion_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients
public class CropDiseaseDetecionServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(CropDiseaseDetecionServiceApplication.class, args);
	}

}
