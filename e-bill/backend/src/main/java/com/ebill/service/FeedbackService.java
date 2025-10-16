package com.ebill.service;

import com.ebill.dto.FeedbackDto;
import com.ebill.entity.Feedback;
import com.ebill.repository.FeedbackRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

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
 * @author Keerthi
 * @version 2.0
 * @since 2025-09-24
 */
@Service
public class FeedbackService {
    
    @Autowired
    private FeedbackRepository feedbackRepository;
    
    public Feedback submitFeedback(FeedbackDto feedbackDto) {
        Feedback feedback = new Feedback();
        feedback.setCustomerId(feedbackDto.getCustomerId());
        feedback.setCustomerName(feedbackDto.getCustomerName());
        feedback.setConsumerNumber(feedbackDto.getConsumerNumber());
        feedback.setDescription(feedbackDto.getDescription());
        
        return feedbackRepository.save(feedback);
    }
    
    public List<Feedback> getAllFeedbacks() {
        return feedbackRepository.findCustomerFeedbacksOnly();
    }
}