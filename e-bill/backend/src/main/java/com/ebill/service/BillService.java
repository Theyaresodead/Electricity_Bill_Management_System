package com.ebill.service;

import com.ebill.entity.Bill;
import com.ebill.repository.BillRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

/**
 * Service class for managing electricity bills in the billing system.
 * Handles bill creation, retrieval, and payment status updates.
 *
 * &lt;p&gt;Example usage:&lt;/p&gt;
 * &lt;pre&gt;{@code
 * BillService billService = new BillService();
 * Bill bill = billService.createBill(newBill);
 * }&lt;/pre&gt;
 *
 * @author Keerthi
 * @version 2.0
 * @since 2025-09-24
 */
@Service
public class BillService {
    
    @Autowired
    private BillRepository billRepository;
    
    public Bill createBill(Bill bill) {
        bill.setBillNumber("BILL-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        return billRepository.save(bill);
    }
    
    public List<Bill> getBillsByConsumerNumber(String consumerNumber) {
        return billRepository.findByConsumerNumber(consumerNumber);
    }
    
    public List<Bill> getUnpaidBills(String consumerNumber) {
        return billRepository.findByConsumerNumberAndStatus(consumerNumber, Bill.BillStatus.UNPAID);
    }
    
    public List<Bill> getBillHistory(String consumerNumber, LocalDate startDate, LocalDate endDate) {
        if (startDate == null) {
            startDate = LocalDate.now().minusMonths(6);
        }
        if (endDate == null) {
            endDate = LocalDate.now();
        }
        return billRepository.findByConsumerNumberAndBillDateBetween(consumerNumber, startDate, endDate);
    }
    
    public void markBillsAsPaid(List<Long> billIds) {
        List<Bill> bills = billRepository.findAllById(billIds);
        bills.forEach(bill -> bill.setStatus(Bill.BillStatus.PAID));
        billRepository.saveAll(bills);
    }
    
    public List<Bill> getAllBills() {
        return billRepository.findAll();
    }
}