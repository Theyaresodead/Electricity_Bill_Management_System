package com.ebill.service;

import com.ebill.dto.PaymentDto;
import com.ebill.entity.Bill;
import com.ebill.entity.Payment;
import com.ebill.repository.BillRepository;
import com.ebill.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Service class for processing payments in the electricity billing system.
 * Manages payment transactions and bill payment status updates.
 *
 * &lt;p&gt;Example usage:&lt;/p&gt;
 * &lt;pre&gt;{@code
 * PaymentService paymentService = new PaymentService();
 * Payment payment = paymentService.processPayment(paymentDto, consumerNumber);
 * }&lt;/pre&gt;
 *
 * @author Utkarsh
 * @version 2.0
 * @since 2025-09-24
 */
@Service
public class PaymentService {
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    @Autowired
    private BillRepository billRepository;
    
    @Autowired
    private BillService billService;
    
    @Transactional
    public Payment processPayment(PaymentDto paymentDto, String consumerNumber) {
        List<Bill> bills = billRepository.findAllById(paymentDto.getBillIds());
        
        if (bills.isEmpty()) {
            throw new RuntimeException("No bills found for payment");
        }
        
        Payment payment = new Payment();
        payment.setPaymentId("PAY-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        payment.setTransactionId("TXN-" + UUID.randomUUID().toString().substring(0, 10).toUpperCase());
        payment.setConsumerNumber(consumerNumber);
        payment.setBillNumbers(bills.stream().map(Bill::getBillNumber).collect(Collectors.joining(",")));
        payment.setTotalAmount(paymentDto.getTotalAmount());
        payment.setCardNumber("****" + paymentDto.getCardNumber().substring(12));
        payment.setCardHolderName(paymentDto.getCardHolderName());
        
        Payment savedPayment = paymentRepository.save(payment);
        
        // Mark bills as paid
        billService.markBillsAsPaid(paymentDto.getBillIds());
        
        return savedPayment;
    }
    
    public List<Payment> getPaymentHistory(String consumerNumber) {
        return paymentRepository.findByConsumerNumber(consumerNumber);
    }
    
    public Payment getPaymentById(String paymentId) {
        return paymentRepository.findByPaymentId(paymentId)
            .orElseThrow(() -> new RuntimeException("Payment not found"));
    }
}