package com.ebill.repository;

import com.ebill.entity.Customer;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

/**
 * Repository interface for Customer entity operations.
 * Provides database access methods for customer management.
 *
 * <p>Example usage:</p>
 * <pre>{@code
 * Optional<Customer> customer = customerRepository.findByUserId("user123");
 * }</pre>
 *
 * @author Utkarsh
 * @version 1.0
 * @since 2025-09-23
 */
@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {
    /**
     * Finds customer by user ID.
     *
     * @param userId the user ID to search for
     * @return Optional containing customer if found
     */
    Optional<Customer> findByUserId(String userId);
    /**
     * Finds customer by consumer number.
     *
     * @param consumerNumber the consumer number to search for
     * @return Optional containing customer if found
     */
    Optional<Customer> findByConsumerNumber(String consumerNumber);
    Optional<Customer> findByEmail(String email);
    boolean existsByConsumerNumber(String consumerNumber);
    boolean existsByUserId(String userId);
    boolean existsByEmail(String email);
    Page<Customer> findByElectricalSectionAndCustomerType(String section, Customer.CustomerType type, Pageable pageable);
}