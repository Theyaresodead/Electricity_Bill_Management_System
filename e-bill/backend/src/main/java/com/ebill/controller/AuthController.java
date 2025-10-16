package com.ebill.controller;

import com.ebill.dto.CustomerRegistrationDto;
import com.ebill.dto.LoginDto;
import com.ebill.entity.Customer;
import com.ebill.security.JwtUtil;
import com.ebill.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

/**
 * Handles authentication operations for the electricity billing system.
 * Provides endpoints for user registration and login with JWT token generation.
 *
 * <p>Example usage:</p>
 * <pre>{@code
 * POST /api/auth/register - Register new customer
 * POST /api/auth/login - Authenticate user
 * }</pre>
 *
 * @author Utkarsh
 * @version 1.0
 * @since 2025-09-23
 */
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    
    @Autowired
    private CustomerService customerService;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    /**
     * Registers a new customer in the system.
     *
     * @param dto customer registration data
     * @return ResponseEntity with registration success or error message
     */
    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody CustomerRegistrationDto dto) {
        try {
            Customer customer = customerService.registerCustomer(dto);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Registration successful");
            response.put("customerId", customer.getId());
            response.put("name", customer.getFullName());
            response.put("email", customer.getEmail());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Authenticates user credentials and generates JWT token.
     *
     * @param loginDto user login credentials
     * @return ResponseEntity with JWT token and user data or error message
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginDto loginDto) {
        try {
            Optional<Customer> customerOpt = customerService.findByUserId(loginDto.getUserId());
            
            if (customerOpt.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "Invalid credentials"));
            }
            
            Customer customer = customerOpt.get();
            
            if (!loginDto.getPassword().equals(customer.getPassword())) {
                return ResponseEntity.badRequest().body(Map.of("error", "Invalid credentials"));
            }
            
            String token = jwtUtil.generateToken(customer.getUserId(), customer.getRole().name());
            
            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            response.put("user", Map.of(
                "id", customer.getId(),
                "userId", customer.getUserId(),
                "name", customer.getFullName(),
                "email", customer.getEmail(),
                "consumerNumber", customer.getConsumerNumber(),
                "role", customer.getRole().name()
            ));
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}