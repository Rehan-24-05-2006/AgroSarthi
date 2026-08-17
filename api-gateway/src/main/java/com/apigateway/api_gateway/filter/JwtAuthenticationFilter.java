package com.apigateway.api_gateway.filter;

import com.apigateway.api_gateway.util.JwtUtil;
import io.jsonwebtoken.Claims;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;

import reactor.core.publisher.Mono;


@Component
@RequiredArgsConstructor
@Slf4j
public class JwtAuthenticationFilter implements GlobalFilter {

    private final JwtUtil jwtUtil;

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {

        String path = exchange.getRequest()
                .getURI()
                .getPath();

        // Allow login and register APIs
        if (path.equals("/auth/login") ||
                path.equals("/auth/register") ||
//                path.equals("/auth/admin/register") ||
                path.equals("/auth/otp-generate") ||
                path.equals("/auth/otp-varify") ||
                path.equals("/auth/otp-regenerate")
        ) {
            log.info("Allow authentication APIs");
            return chain.filter(exchange);
        }

        // Get Authorization Header
        String authHeader = exchange.getRequest()
                .getHeaders()
                .getFirst("Authorization");


        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            log.error("JWT token missing");
            exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
            return exchange.getResponse().setComplete();
        }

        System.out.println("JWT Authentication to redirect od this service");

        String token = authHeader.substring(7);

        // Validate JWT
        if (!jwtUtil.validateToken(token)) {

            log.error("Invalid JWT token");
            exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);

            return exchange.getResponse().setComplete();
        }


        // Extract user details from JWT
        Claims claims = jwtUtil.getClaims(token);
        String userId = claims.get("userId").toString();
        String email = claims.get("email").toString();
        String role = claims.get("role").toString();

        log.info("Authenticated User : {} {}", userId, email);


        if (role.equalsIgnoreCase("ADMIN")) {

            boolean allowed = path.startsWith("/admin/")
                    || path.startsWith("/auth/")
                    || path.startsWith("/advise/")
                    || path.startsWith("/gemini/")
                    || path.startsWith("/farmer/")
                    || path.startsWith("/weather/")
                    || path.startsWith("/detection/");

            if (!allowed) {
                log.warn("ADMIN access denied: {} tried to access {}", email, path);
                exchange.getResponse().setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
        }
        else if (role.equalsIgnoreCase("USER")) {

            boolean allowed = path.startsWith("/auth/")
                    || path.startsWith("/advise/")
                    || path.startsWith("/gemini/")
                    || path.startsWith("/farmer/")
                    || path.startsWith("/weather/")
                    || path.startsWith("/detection/");

            if (!allowed) {
                log.warn("USER access denied: {} tried to access {}", email, path);
                exchange.getResponse()
                        .setStatusCode(HttpStatus.FORBIDDEN);
                return exchange.getResponse().setComplete();
            }
        }


        ServerHttpRequest request = exchange.getRequest()
                .mutate()
                .header("X-User-Id", userId)
                .header("X-User-Email", email)
                .header("X-User-Role", role)
                .build();

        // Forward modified request
        return chain.filter(exchange.mutate().request(request).build());
    }

}