package com.ebill.service;

import com.ebill.entity.Complaint;
import com.ebill.repository.ComplaintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

/**
 * Service class for managing customer complaints in the billing system.
 * Handles complaint registration, tracking, and resolution processes.
 *
 * &lt;p&gt;Example usage:&lt;/p&gt;
 * &lt;pre&gt;{@code
 * ComplaintService complaintService = new ComplaintService();
 * Complaint complaint = complaintService.registerComplaint(newComplaint);
 * }&lt;/pre&gt;
 *
 * @author Utkarsh
 * @version 2.0
 * @since 2025-09-24
 */
@Service
public class ComplaintService {
    
    @Autowired
    private ComplaintRepository complaintRepository;
    
    public Complaint registerComplaint(Complaint complaint) {
        complaint.setComplaintId("CMP-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        return complaintRepository.save(complaint);
    }
    
    public Complaint getComplaintById(String complaintId) {
        return complaintRepository.findByComplaintId(complaintId)
            .orElseThrow(() -> new RuntimeException("Complaint not found"));
    }
    
    public List<Complaint> getComplaintsByConsumer(String consumerNumber) {
        return complaintRepository.findByConsumerNumber(consumerNumber);
    }
    
    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }
    
    public List<Complaint> getComplaintsByStatus(Complaint.ComplaintStatus status) {
        return complaintRepository.findByStatus(status);
    }
    
    public Complaint updateComplaintStatus(String complaintId, Complaint.ComplaintStatus status, String notes) {
        Complaint complaint = getComplaintById(complaintId);
        complaint.setStatus(status);
        complaint.setNotes(notes);
        complaint.setUpdatedAt(LocalDateTime.now());
        return complaintRepository.save(complaint);
    }
    
    public Complaint assignComplaint(String complaintId, String assignedTo) {
        Complaint complaint = getComplaintById(complaintId);
        complaint.setAssignedTo(assignedTo);
        complaint.setStatus(Complaint.ComplaintStatus.IN_PROGRESS);
        complaint.setUpdatedAt(LocalDateTime.now());
        return complaintRepository.save(complaint);
    }
}