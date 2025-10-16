package com.ebill.controller;

import com.ebill.dto.PaymentDto;
import com.ebill.entity.Bill;
import com.ebill.entity.Complaint;
import com.ebill.entity.Customer;
import com.ebill.entity.Payment;
import com.ebill.security.JwtUtil;
import com.ebill.service.BillService;
import com.ebill.service.ComplaintService;
import com.ebill.service.CustomerService;
import com.ebill.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * REST controller for customer operations in the electricity billing system.
 * Provides endpoints for bill management, payments, and complaint handling.
 *
 * <p>Example usage:</p>
 * <pre>{@code
 * GET /api/customer/bills - Get customer bills
 * POST /api/customer/payment - Process payment
 * }</pre>
 *
 * @author Keerthi
 * @version 1.0
 * @since 2025-09-23
 */
@RestController
@RequestMapping("/api/customer")
@CrossOrigin(origins = "*")
public class CustomerController {
    
    @Autowired
    private CustomerService customerService;
    
    @Autowired
    private BillService billService;
    
    @Autowired
    private PaymentService paymentService;
    
    @Autowired
    private ComplaintService complaintService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    /**
     * Extracts consumer number from JWT token.
     *
     * @param token JWT authorization token
     * @return consumer number of the authenticated customer
     */
    private String getConsumerNumberFromToken(String token) {
        String userId = jwtUtil.getUserIdFromToken(token.replace("Bearer ", ""));
        Customer customer = customerService.findByUserId(userId)
            .orElseThrow(() -> new RuntimeException("Customer not found"));
        return customer.getConsumerNumber();
    }
    
    /**
     * Retrieves customer profile information.
     *
     * @param token JWT authorization token
     * @return ResponseEntity with customer profile data
     */
    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(@RequestHeader("Authorization") String token) {
        try {
            String userId = jwtUtil.getUserIdFromToken(token.replace("Bearer ", ""));
            Customer customer = customerService.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
            
            return ResponseEntity.ok(Map.of(
                "accountNumber", customer.getConsumerNumber(),
                "name", customer.getFullName(),
                "address", customer.getAddress(),
                "email", customer.getEmail(),
                "mobile", customer.getMobileNumber(),
                "connectionStatus", customer.getConnectionStatus()
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping("/bills")
    public ResponseEntity<?> getBills(@RequestHeader("Authorization") String token) {
        try {
            String consumerNumber = getConsumerNumberFromToken(token);
            List<Bill> bills = billService.getBillsByConsumerNumber(consumerNumber);
            return ResponseEntity.ok(bills);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping("/bills/unpaid")
    public ResponseEntity<?> getUnpaidBills(@RequestHeader("Authorization") String token) {
        try {
            String consumerNumber = getConsumerNumberFromToken(token);
            List<Bill> bills = billService.getUnpaidBills(consumerNumber);
            return ResponseEntity.ok(bills);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping("/bills/history")
    public ResponseEntity<?> getBillHistory(@RequestHeader("Authorization") String token,
                                          @RequestParam(required = false) String startDate,
                                          @RequestParam(required = false) String endDate) {
        try {
            String consumerNumber = getConsumerNumberFromToken(token);
            LocalDate start = startDate != null ? LocalDate.parse(startDate) : null;
            LocalDate end = endDate != null ? LocalDate.parse(endDate) : null;
            List<Bill> bills = billService.getBillHistory(consumerNumber, start, end);
            return ResponseEntity.ok(bills);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Processes payment for selected bills.
     *
     * @param token JWT authorization token
     * @param paymentDto payment information including card details
     * @return ResponseEntity with payment confirmation or error
     */
    @PostMapping("/payment")
    public ResponseEntity<?> processPayment(@RequestHeader("Authorization") String token,
                                          @Valid @RequestBody PaymentDto paymentDto) {
        try {
            String consumerNumber = getConsumerNumberFromToken(token);
            Payment payment = paymentService.processPayment(paymentDto, consumerNumber);
            
            return ResponseEntity.ok(Map.of(
                "paymentId", payment.getPaymentId(),
                "transactionId", payment.getTransactionId(),
                "amount", payment.getTotalAmount(),
                "status", payment.getStatus(),
                "message", "Payment processed successfully"
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Registers a new complaint for the customer.
     *
     * @param token JWT authorization token
     * @param complaint complaint details
     * @return ResponseEntity with complaint ID and confirmation
     */
    @PostMapping("/complaints")
    public ResponseEntity<?> registerComplaint(@RequestHeader("Authorization") String token,
                                             @RequestBody Complaint complaint) {
        try {
            String consumerNumber = getConsumerNumberFromToken(token);
            complaint.setConsumerNumber(consumerNumber);
            Complaint savedComplaint = complaintService.registerComplaint(complaint);
            
            return ResponseEntity.ok(Map.of(
                "complaintId", savedComplaint.getComplaintId(),
                "estimatedResolution", "3-5 business days",
                "message", "Complaint registered successfully"
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping("/complaints/{complaintId}")
    public ResponseEntity<?> getComplaintStatus(@PathVariable String complaintId) {
        try {
            Complaint complaint = complaintService.getComplaintById(complaintId);
            return ResponseEntity.ok(Map.of(
                "complaintId", complaint.getComplaintId(),
                "date", complaint.getCreatedAt(),
                "type", complaint.getType(),
                "status", complaint.getStatus()
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping("/complaints")
    public ResponseEntity<?> getComplaintHistory(@RequestHeader("Authorization") String token) {
        try {
            String consumerNumber = getConsumerNumberFromToken(token);
            List<Complaint> complaints = complaintService.getComplaintsByConsumer(consumerNumber);
            return ResponseEntity.ok(complaints);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}