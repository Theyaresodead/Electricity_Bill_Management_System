package com.ebill.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.List;

/**
 * Data Transfer Object for payment processing.
 * Contains payment details and card information for bill payments.
 *
 * <p>Example usage:</p>
 * <pre>{@code
 * PaymentDto paymentDto = new PaymentDto();
 * paymentDto.setCardNumber("1234567890123456");
 * paymentDto.setTotalAmount(new BigDecimal("100.00"));
 * }</pre>
 *
 * @author Utkarsh
 * @version 1.0
 * @since 2025-09-23
 */
public class PaymentDto {
    @NotEmpty
    private List<Long> billIds;
    
    @NotBlank
    @Pattern(regexp = "\\d{16}", message = "Card number must be 16 digits")
    private String cardNumber;
    
    @NotBlank
    @Pattern(regexp = "(0[1-9]|1[0-2])/\\d{2}", message = "Expiry must be in MM/YY format")
    private String expiryDate;
    
    @NotBlank
    @Pattern(regexp = "\\d{3}", message = "CVV must be 3 digits")
    private String cvv;
    
    @NotBlank
    private String cardHolderName;
    
    @NotNull
    @DecimalMin(value = "0.01")
    private BigDecimal totalAmount;
    
    // Getters and Setters
    public List<Long> getBillIds() { return billIds; }
    public void setBillIds(List<Long> billIds) { this.billIds = billIds; }
    
    public String getCardNumber() { return cardNumber; }
    public void setCardNumber(String cardNumber) { this.cardNumber = cardNumber; }
    
    public String getExpiryDate() { return expiryDate; }
    public void setExpiryDate(String expiryDate) { this.expiryDate = expiryDate; }
    
    public String getCvv() { return cvv; }
    public void setCvv(String cvv) { this.cvv = cvv; }
    
    public String getCardHolderName() { return cardHolderName; }
    public void setCardHolderName(String cardHolderName) { this.cardHolderName = cardHolderName; }
    
    public BigDecimal getTotalAmount() { return totalAmount; }
    public void setTotalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; }
}