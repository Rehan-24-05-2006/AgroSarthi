package com.apigateway.api_gateway;

import com.apigateway.api_gateway.config.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
public class SpringSecurityTest {

    @Test
    public void security() {
        SecurityConfig securityConfig = new SecurityConfig();
    }

}
