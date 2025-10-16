package com.ebill;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main application class for the Electricity Billing Management System.
 * Entry point for Spring Boot application startup.
 *
 * <p>Example usage:</p>
 * <pre>{@code
 * // Run with: java -jar application.jar
 * // Or: mvn spring-boot:run
 * }</pre>
 *
 * @author Keerthi
 * @version 1.0
 * @since 2025-09-23
 */
@SpringBootApplication
public class ElectricityManagementApplication {
    /**
     * Main method to start the Spring Boot application.
     *
     * @param args command line arguments
     */
    public static void main(String[] args) {
        SpringApplication.run(ElectricityManagementApplication.class, args);
    }
}