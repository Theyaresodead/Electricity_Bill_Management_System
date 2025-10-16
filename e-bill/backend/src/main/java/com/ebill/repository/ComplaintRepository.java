package com.ebill.repository;

import com.ebill.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    Optional<Complaint> findByComplaintId(String complaintId);
    List<Complaint> findByConsumerNumber(String consumerNumber);
    List<Complaint> findByStatus(Complaint.ComplaintStatus status);
    List<Complaint> findByTypeAndCreatedAtBetween(String type, LocalDateTime start, LocalDateTime end);
    boolean existsByComplaintId(String complaintId);
}