package com.mediconnect.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.sql.DataSource;
import java.sql.Connection;

@RestController
public class HealthController {

    private final DataSource dataSource;

    public HealthController(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @GetMapping("/")
    public String home() {
        return "MediConnect Spring Boot API Working";
    }

    @GetMapping("/test-db")
    public String testDb() {
        try (Connection conn = dataSource.getConnection()) {
            return conn.isValid(2) ? "MySQL Database is connected" : "MySQL Database is NOT connected";
        } catch (Exception e) {
            return "MySQL Database connection error: " + e.getMessage();
        }
    }
}
