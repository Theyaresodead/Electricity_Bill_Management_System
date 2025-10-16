package com.ebill.controller;

import com.ebill.entity.Bill;
import com.ebill.entity.Complaint;
import com.ebill.entity.Customer;
import com.ebill.service.BillService;
import com.ebill.service.ComplaintService;
import com.ebill.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

/**
 * REST controller for admin operations in the electricity billing system.
 * Provides endpoints for managing customers, bills, and complaints with administrative privileges.
 *
 * <p>Example usage:</p>
 * <pre>{@code
 * // Add a new customer
 * POST /api/admin/customers
 * // Get all bills
 * GET /api/admin/bills
 * }</pre>
 *
 * @author Keerthi
 * @version 1.0
 * @since 2025-09-23
 */
@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {
    
    @Autowired
    private CustomerService customerService;
    
    @Autowired
    private BillService billService;
    
    @Autowired
    private ComplaintService complaintService;
    
    /**
     * Adds a new customer to the system with admin privileges.
     * Sets the customer role to CUSTOMER and registers them in the system.
     *
     * @param customer the customer entity to be added
     * @return ResponseEntity containing success message and customer data, or error message
     */
    @PostMapping("/customers")
    public ResponseEntity<?> addCustomer(@RequestBody Customer customer) {
        try {
            // Set role as CUSTOMER for admin-created customers
            customer.setRole(Customer.Role.CUSTOMER);
            Customer savedCustomer = customerService.registerCustomer(
                // Convert to DTO format - simplified for admin creation
                convertToRegistrationDto(customer)
            );
            return ResponseEntity.ok(Map.of("message", "Customer added successfully", "customer", savedCustomer));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Retrieves a paginated list of all customers in the system.
     *
     * @param page the page number (default: 0)
     * @param size the page size (default: 10)
     * @return ResponseEntity containing paginated customer data or error message
     */
    @GetMapping("/customers")
    public ResponseEntity<?> getCustomers(@RequestParam(defaultValue = "0") int page,
                                        @RequestParam(defaultValue = "10") int size) {
        try {
            Page<Customer> customers = customerService.getAllCustomers(PageRequest.of(page, size));
            return ResponseEntity.ok(customers);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Updates an existing customer's information.
     *
     * @param id the customer ID to update
     * @param customer the updated customer data
     * @return ResponseEntity containing success message and updated customer data, or error message
     */
    @PutMapping("/customers/{id}")
    public ResponseEntity<?> updateCustomer(@PathVariable Long id, @RequestBody Customer customer) {
        try {
            Customer updatedCustomer = customerService.updateCustomer(id, customer);
            return ResponseEntity.ok(Map.of("message", "Customer updated successfully", "customer", updatedCustomer));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Toggles the connection status (ACTIVE/INACTIVE) for a customer.
     *
     * @param consumerNumber the consumer number of the customer
     * @return ResponseEntity containing success message and new connection status, or error message
     */
    @PutMapping("/customers/{consumerNumber}/toggle-connection")
    public ResponseEntity<?> toggleConnection(@PathVariable String consumerNumber) {
        try {
            Customer customer = customerService.toggleConnectionStatus(consumerNumber);
            return ResponseEntity.ok(Map.of(
                "message", "Connection status updated successfully",
                "status", customer.getConnectionStatus()
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Creates a new bill in the system.
     *
     * @param bill the bill entity to be created
     * @return ResponseEntity containing success message and bill data, or error message
     */
    @PostMapping("/bills")
    public ResponseEntity<?> addBill(@RequestBody Bill bill) {
        try {
            Bill savedBill = billService.createBill(bill);
            return ResponseEntity.ok(Map.of("message", "Bill added successfully", "bill", savedBill));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Retrieves all bills in the system.
     *
     * @return ResponseEntity containing list of all bills or error message
     */
    @GetMapping("/bills")
    public ResponseEntity<?> getAllBills() {
        try {
            List<Bill> bills = billService.getAllBills();
            return ResponseEntity.ok(bills);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Retrieves all bills for a specific customer by consumer number.
     *
     * @param consumerNumber the consumer number to search bills for
     * @return ResponseEntity containing list of customer bills or error message
     */
    @GetMapping("/bills/customer/{consumerNumber}")
    public ResponseEntity<?> getBillsByCustomer(@PathVariable String consumerNumber) {
        try {
            List<Bill> bills = billService.getBillsByConsumerNumber(consumerNumber);
            return ResponseEntity.ok(bills);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Retrieves all complaints in the system.
     *
     * @return ResponseEntity containing list of all complaints or error message
     */
    @GetMapping("/complaints")
    public ResponseEntity<?> getAllComplaints() {
        try {
            List<Complaint> complaints = complaintService.getAllComplaints();
            return ResponseEntity.ok(complaints);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Updates a complaint's status, notes, or assignment.
     *
     * @param complaintId the complaint ID to update
     * @param updates map containing status, notes, or assignedTo fields
     * @return ResponseEntity containing success message and updated complaint data, or error message
     */
    @PutMapping("/complaints/{complaintId}")
    public ResponseEntity<?> updateComplaint(@PathVariable String complaintId,
                                           @RequestBody Map<String, String> updates) {
        try {
            String status = updates.get("status");
            String notes = updates.get("notes");
            String assignedTo = updates.get("assignedTo");
            
            Complaint complaint;
            if (assignedTo != null) {
                complaint = complaintService.assignComplaint(complaintId, assignedTo);
            } else {
                complaint = complaintService.updateComplaintStatus(
                    complaintId, 
                    Complaint.ComplaintStatus.valueOf(status), 
                    notes
                );
            }
            
            return ResponseEntity.ok(Map.of("message", "Complaint updated successfully", "complaint", complaint));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Converts a Customer entity to CustomerRegistrationDto for service layer processing.
     *
     * @param customer the customer entity to convert
     * @return CustomerRegistrationDto with mapped fields
     */
    private com.ebill.dto.CustomerRegistrationDto convertToRegistrationDto(Customer customer) {
        com.ebill.dto.CustomerRegistrationDto dto = new com.ebill.dto.CustomerRegistrationDto();
        dto.setConsumerNumber(customer.getConsumerNumber());
        dto.setFullName(customer.getFullName());
        dto.setAddress(customer.getAddress());
        dto.setEmail(customer.getEmail());
        dto.setMobileNumber(customer.getMobileNumber());
        dto.setCustomerType(customer.getCustomerType().name());
        dto.setElectricalSection(customer.getElectricalSection());
        dto.setUserId(customer.getUserId());
        dto.setPassword(customer.getPassword());
        dto.setConfirmPassword(customer.getPassword());
        return dto;
    }
}