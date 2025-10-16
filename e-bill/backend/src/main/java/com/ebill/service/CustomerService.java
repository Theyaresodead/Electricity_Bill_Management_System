package com.ebill.service;

import com.ebill.dto.CustomerRegistrationDto;
import com.ebill.entity.Customer;
import com.ebill.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

/**
 * Service class for managing customer operations in the billing system.
 * Handles customer registration, authentication, and profile management.
 *
 * &lt;p&gt;Example usage:&lt;/p&gt;
 * &lt;pre&gt;{@code
 * CustomerService customerService = new CustomerService();
 * Customer customer = customerService.registerCustomer(dto);
 * }&lt;/pre&gt;
 *
 * @author Utkarsh
 * @version 2.0
 * @since 2025-09-24
 */
@Service
public class CustomerService {
    
    @Autowired
    private CustomerRepository customerRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    public Customer registerCustomer(CustomerRegistrationDto dto) {
        if (!dto.getPassword().equals(dto.getConfirmPassword())) {
            throw new RuntimeException("Passwords do not match");
        }
        
        if (customerRepository.existsByConsumerNumber(dto.getConsumerNumber())) {
            throw new RuntimeException("Consumer number already exists");
        }
        
        if (customerRepository.existsByUserId(dto.getUserId())) {
            throw new RuntimeException("User ID already exists");
        }
        
        if (customerRepository.existsByEmail(dto.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        Customer customer = new Customer();
        customer.setConsumerNumber(dto.getConsumerNumber());
        customer.setFullName(dto.getFullName());
        customer.setAddress(dto.getAddress());
        customer.setEmail(dto.getEmail());
        customer.setMobileNumber(dto.getMobileNumber());
        customer.setCustomerType(Customer.CustomerType.valueOf(dto.getCustomerType()));
        customer.setElectricalSection(dto.getElectricalSection());
        customer.setUserId(dto.getUserId());
        customer.setPassword(dto.getPassword());
        
        return customerRepository.save(customer);
    }
    
    public Optional<Customer> findByUserId(String userId) {
        return customerRepository.findByUserId(userId);
    }
    
    public Optional<Customer> findByConsumerNumber(String consumerNumber) {
        return customerRepository.findByConsumerNumber(consumerNumber);
    }
    
    public Page<Customer> getAllCustomers(Pageable pageable) {
        return customerRepository.findAll(pageable);
    }
    
    public Customer updateCustomer(Long id, Customer customer) {
        Customer existing = customerRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Customer not found"));
        
        existing.setFullName(customer.getFullName());
        existing.setAddress(customer.getAddress());
        existing.setMobileNumber(customer.getMobileNumber());
        existing.setCustomerType(customer.getCustomerType());
        
        return customerRepository.save(existing);
    }
    
    public Customer toggleConnectionStatus(String consumerNumber) {
        Customer customer = customerRepository.findByConsumerNumber(consumerNumber)
            .orElseThrow(() -> new RuntimeException("Customer not found"));
        
        customer.setConnectionStatus(
            customer.getConnectionStatus() == Customer.ConnectionStatus.ACTIVE 
                ? Customer.ConnectionStatus.INACTIVE 
                : Customer.ConnectionStatus.ACTIVE
        );
        
        return customerRepository.save(customer);
    }
}