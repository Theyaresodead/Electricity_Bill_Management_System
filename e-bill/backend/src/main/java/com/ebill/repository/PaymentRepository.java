package com.ebill.repository;

import com.ebill.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findByPaymentId(String paymentId);
    List<Payment> findByConsumerNumber(String consumerNumber);
    boolean existsByPaymentId(String paymentId);
    boolean existsByTransactionId(String transactionId);
}