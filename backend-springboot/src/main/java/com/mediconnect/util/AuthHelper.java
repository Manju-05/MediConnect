package com.mediconnect.util;

import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class AuthHelper {

    private final JwtUtil jwtUtil;

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${app.admin.password}")
    private String adminPassword;

    public AuthHelper(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    public Long getUserIdFromToken(String token) {
        if (token == null || token.isBlank()) {
            return null;
        }
        try {
            Claims claims = jwtUtil.parseToken(token);
            if (!"USER".equals(claims.get("role", String.class))) {
                return null;
            }
            return Long.parseLong(claims.getSubject());
        } catch (Exception e) {
            return null;
        }
    }

    public boolean isAdminTokenValid(String aToken) {
        if (aToken == null || aToken.isBlank()) {
            return false;
        }
        try {
            Claims claims = jwtUtil.parseToken(aToken);
            return "ADMIN".equals(claims.get("role", String.class))
                    && (adminEmail + adminPassword).equals(claims.getSubject());
        } catch (Exception e) {
            return false;
        }
    }
}
