package com.ebill.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;

/**
 * Entity representing a customer in the electricity billing system.
 * Contains customer information, authentication details, and connection status.
 *
 * <p>Example usage:</p>
 * <pre>{@code
 * Customer customer = new Customer();
 * customer.setConsumerNumber("1234567890123456");
 * customer.setFullName("John Doe");
 * }</pre>
 *
 * @author Utkarsh
 * @version 1.0
 * @since 2025-09-23
 */
@Entity
@Table(name = "customers")
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false, length = 13)
    @Pattern(regexp = "\\d{13}")
    private String consumerNumber;
    
    @Column(nullable = false, length = 50)
    @Pattern(regexp = "[A-Za-z\\s]+")
    private String fullName;
    
    @Column(nullable = false)
    private String address;
    
    @Column(unique = true, nullable = false)
    @Email
    private String email;
    
    @Column(nullable = false)
    @Pattern(regexp = "\\d{10}")
    private String mobileNumber;
    
    @Enumerated(EnumType.STRING)
    private CustomerType customerType;
    
    private String electricalSection;
    
    @Column(unique = true, nullable = false)
    @Size(min = 5, max = 20)
    private String userId;
    
    @Column(nullable = false)
    private String password;
    
    @Enumerated(EnumType.STRING)
    private Role role = Role.CUSTOMER;
    
    @Enumerated(EnumType.STRING)
    private ConnectionStatus connectionStatus = ConnectionStatus.ACTIVE;
    
    private LocalDateTime createdAt = LocalDateTime.now();
    
    /**
     * Enumeration for customer types in the billing system.
     */
    public enum CustomerType {
        RESIDENTIAL, COMMERCIAL
    }
    
    /**
     * Enumeration for user roles in the system.
     */
    public enum Role {
        CUSTOMER, ADMIN, SME
    }
    
    /**
     * Enumeration for connection status.
     */
    public enum ConnectionStatus {
        ACTIVE, INACTIVE
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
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
    
    public CustomerType getCustomerType() { return customerType; }
    public void setCustomerType(CustomerType customerType) { this.customerType = customerType; }
    
    public String getElectricalSection() { return electricalSection; }
    public void setElectricalSection(String electricalSection) { this.electricalSection = electricalSection; }
    
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    
    public ConnectionStatus getConnectionStatus() { return connectionStatus; }
    public void setConnectionStatus(ConnectionStatus connectionStatus) { this.connectionStatus = connectionStatus; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}