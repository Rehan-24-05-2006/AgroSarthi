package com.apigateway.api_gateway;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Bean;

@SpringBootTest
class ApiGatewayApplicationTests {

	@Test
	void contextLoads() {
	}

    @Bean
    CommandLineRunner test() {
        return args -> System.out.println("APPLICATION STARTED");
    }

    @Test
    public void test2() {
        test();
    }

}
