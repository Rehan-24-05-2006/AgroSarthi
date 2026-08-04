package com.apigateway.api_gateway.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.web.server.SecurityWebFilterChain;

@Configuration
@Slf4j
public class SecurityConfig {

    public SecurityConfig() {
        System.out.println("SECURITY CONFIG CONSTRUCTOR");
    }

    @Bean
    SecurityWebFilterChain securityWebFilterChain(ServerHttpSecurity http){

        return http
                .csrf(ServerHttpSecurity.CsrfSpec::disable)
                .authorizeExchange(exchange ->
                        exchange.anyExchange()
                                .permitAll()
                ).build();
    }

}
