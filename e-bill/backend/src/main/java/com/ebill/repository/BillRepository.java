package com.ebill.repository;

import com.ebill.entity.Bill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

/**
 * Repository interface for Bill entity operations.
 * Provides database access methods for bill management.
 *
 * <p>Example usage:</p>
 * <pre>{@code
 * List<Bill> bills = billRepository.findByConsumerNumber("1234567890123456");
 * }</pre>
 *
 * @author Keerthi
 * @version 1.0
 * @since 2025-09-23
 */
@Repository
public interface BillRepository extends JpaRepository<Bill, Long> {
    /**
     * Finds all bills for a specific consumer number.
     *
     * @param consumerNumber the consumer number to search for
     * @return list of bills for the consumer
     */
    List<Bill> findByConsumerNumber(String consumerNumber);
    /**
     * Finds bills by consumer number and payment status.
     *
     * @param consumerNumber the consumer number
     * @param status the bill status to filter by
     * @return list of bills matching criteria
     */
    List<Bill> findByConsumerNumberAndStatus(String consumerNumber, Bill.BillStatus status);
    List<Bill> findByConsumerNumberAndBillDateBetween(String consumerNumber, LocalDate startDate, LocalDate endDate);
    boolean existsByBillNumber(String billNumber);
}