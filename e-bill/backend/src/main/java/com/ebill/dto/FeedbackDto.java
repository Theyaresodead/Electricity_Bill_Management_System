package com.ebill.dto;

public class FeedbackDto {
    private String customerId;
    private String customerName;
    private String consumerNumber;
    private String description;
    
    // Getters and Setters
    public String getCustomerId() { return customerId; }
    public void setCustomerId(String customerId) { this.customerId = customerId; }
    
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    
    public String getConsumerNumber() { return consumerNumber; }
    public void setConsumerNumber(String consumerNumber) { this.consumerNumber = consumerNumber; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}