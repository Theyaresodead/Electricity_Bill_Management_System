package com.ebill.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * Data Transfer Object for user authentication.
 * Contains user credentials for login process.
 *
 * <p>Example usage:</p>
 * <pre>{@code
 * LoginDto loginDto = new LoginDto();
 * loginDto.setUserId("user123");
 * loginDto.setPassword("password");
 * }</pre>
 *
 * @author Keerthi
 * @version 1.0
 * @since 2025-09-23
 */
public class LoginDto {
    @NotBlank
    private String userId;
    
    @NotBlank
    private String password;
    
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}