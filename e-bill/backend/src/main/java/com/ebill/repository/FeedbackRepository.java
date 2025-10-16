package com.ebill.repository;

import com.ebill.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    
    @Query("SELECT f FROM Feedback f JOIN Customer c ON f.customerId = c.userId WHERE c.role = 'CUSTOMER'")
    List<Feedback> findCustomerFeedbacksOnly();
}