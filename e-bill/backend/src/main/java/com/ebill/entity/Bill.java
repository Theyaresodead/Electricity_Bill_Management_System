package com.ebill.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Entity representing an electricity bill in the billing system.
 * Contains billing information, amounts, and payment status.
 *
 * <p>Example usage:</p>
 * <pre>{@code
 * Bill bill = new Bill();
 * bill.setConsumerNumber("1234567890123456");
 * bill.setAmount(new BigDecimal("150.00"));
 * }</pre>
 *
 * @author Keerthi
 * @version 1.0
 * @since 2025-09-23
 */
@Entity
@Table(name = "bills")
public class Bill {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String consumerNumber;
    
    @Column(unique = true, nullable = false)
    private String billNumber;
    
    @Column(nullable = false)
    private String billingPeriod;
    
    @Column(nullable = false)
    private LocalDate billDate;
    
    @Column(nullable = false)
    private LocalDate dueDate;
    
    private LocalDate disconnectionDate;
    
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal amount;
    
    @Column(precision = 10, scale = 2)
    private BigDecimal lateFee = BigDecimal.ZERO;
    
    @Enumerated(EnumType.STRING)
    private BillStatus status = BillStatus.UNPAID;
    
    @Enumerated(EnumType.STRING)
    private ConnectionType connectionType;
    
    private LocalDateTime createdAt = LocalDateTime.now();
    
    /**
     * Enumeration for bill payment status.
     */
    public enum BillStatus {
        PAID, UNPAID, OVERDUE
    }
    
    /**
     * Enumeration for connection types.
     */
    public enum ConnectionType {
        RESIDENTIAL, COMMERCIAL
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getConsumerNumber() { return consumerNumber; }
    public void setConsumerNumber(String consumerNumber) { this.consumerNumber = consumerNumber; }
    
    public String getBillNumber() { return billNumber; }
    public void setBillNumber(String billNumber) { this.billNumber = billNumber; }
    
    public String getBillingPeriod() { return billingPeriod; }
    public void setBillingPeriod(String billingPeriod) { this.billingPeriod = billingPeriod; }
    
    public LocalDate getBillDate() { return billDate; }
    public void setBillDate(LocalDate billDate) { this.billDate = billDate; }
    
    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }
    
    public LocalDate getDisconnectionDate() { return disconnectionDate; }
    public void setDisconnectionDate(LocalDate disconnectionDate) { this.disconnectionDate = disconnectionDate; }
    
    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
    
    public BigDecimal getLateFee() { return lateFee; }
    public void setLateFee(BigDecimal lateFee) { this.lateFee = lateFee; }
    
    public BillStatus getStatus() { return status; }
    public void setStatus(BillStatus status) { this.status = status; }
    
    public ConnectionType getConnectionType() { return connectionType; }
    public void setConnectionType(ConnectionType connectionType) { this.connectionType = connectionType; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}