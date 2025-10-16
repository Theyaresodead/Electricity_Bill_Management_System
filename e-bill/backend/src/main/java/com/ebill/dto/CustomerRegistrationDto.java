package com.ebill.dto;

import jakarta.validation.constraints.*;

/**
 * Data Transfer Object for customer registration.
 * Contains validation rules for customer signup process.
 *
 * <p>Example usage:</p>
 * <pre>{@code
 * CustomerRegistrationDto dto = new CustomerRegistrationDto();
 * dto.setConsumerNumber("1234567890123456");
 * dto.setEmail("customer@example.com");
 * }</pre>
 *
 * @author Utkarsh
 * @version 1.0
 * @since 2025-09-23
 */
public class CustomerRegistrationDto {
    @NotBlank
    @Pattern(regexp = "\\d{13}", message = "Consumer number must be 13 digits")
    private String consumerNumber;
    
    @NotBlank
    @Size(max = 50)
    @Size(max = 50)
    @NotBlank
    private String fullName;
    
    @NotBlank
    private String address;
    
    @NotBlank
    @Email
    private String email;
    
    @NotBlank
    @Pattern(regexp = "\\d{10}", message = "Mobile number must be 10 digits")
    private String mobileNumber;
    
    @NotNull
    private String customerType;
    
    @NotBlank
    private String electricalSection;
    
    @NotBlank
    @Size(min = 5, max = 20)
    private String userId;
    
    @NotBlank
    @Size(min = 8)
    @Size(min = 8)
    private String password;
    
    @NotBlank
    private String confirmPassword;
    
    // Getters and Setters
    public String getConsumerNumber() { return consumerNumber; }
    public void setConsumerNumber(String consumerNumber) { this.consumerNumber = consumerNumber; }
    
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getMobileNumber() { return mobileNumber; }
    public void setMobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; }
    
    public String getCustomerType() { return customerType; }
    public void setCustomerType(String customerType) { this.customerType = customerType; }
    
    public String getElectricalSection() { return electricalSection; }
    public void setElectricalSection(String electricalSection) { this.electricalSection = electricalSection; }
    
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    
    public String getConfirmPassword() { return confirmPassword; }
    public void setConfirmPassword(String confirmPassword) { this.confirmPassword = confirmPassword; }
}