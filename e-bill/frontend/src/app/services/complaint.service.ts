import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface ComplaintSearchCriteria {
  customerId?: string;
  consumerNumber?: string;
  complaintId?: string;
  complaintType?: string;
  dateFrom?: string;
  dateTo?: string;
  status?: string;
}

export interface ComplaintDetails {
  complaintId: string;
  customerId: string;
  consumerNumber: string;
  complaintType: string;
  description: string;
  dateSubmitted: string;
  status: string;
  lastUpdated: string;
  assignedTo?: string;
  notes?: string;
  priority?: string;
}

export interface ComplaintUpdateRequest {
  status: string;
  notes?: string;
  assignedTo?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ComplaintService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  // Search complaints based on criteria
  searchComplaints(criteria: ComplaintSearchCriteria): Observable<ComplaintDetails[]> {
    // Mock data for demonstration
    const mockComplaints: ComplaintDetails[] = [
      {
        complaintId: 'C001',
        customerId: 'CUST001',
        consumerNumber: '1234567890123',
        complaintType: 'BILLING',
        description: 'Incorrect bill amount charged for December 2023',
        dateSubmitted: '2024-01-15',
        status: 'OPEN',
        lastUpdated: '2024-01-15',
        priority: 'HIGH'
      },
      {
        complaintId: 'C002',
        customerId: 'CUST002',
        consumerNumber: '1234567890124',
        complaintType: 'SERVICE_INTERRUPTION',
        description: 'Frequent power outages in my area for the past week',
        dateSubmitted: '2024-01-14',
        status: 'IN_PROGRESS',
        lastUpdated: '2024-01-16',
        assignedTo: 'SME001',
        priority: 'MEDIUM'
      },
      {
        complaintId: 'C003',
        customerId: 'CUST003',
        consumerNumber: '1234567890125',
        complaintType: 'METER_READING',
        description: 'Meter reading seems incorrect, showing unusually high consumption',
        dateSubmitted: '2024-01-13',
        status: 'RESOLVED',
        lastUpdated: '2024-01-17',
        assignedTo: 'SME002',
        notes: 'Meter calibrated and issue resolved',
        priority: 'LOW'
      },
      {
        complaintId: 'C004',
        customerId: 'CUST001',
        consumerNumber: '1234567890123',
        complaintType: 'CONNECTION',
        description: 'New connection request not processed after payment',
        dateSubmitted: '2024-01-12',
        status: 'OPEN',
        lastUpdated: '2024-01-12',
        priority: 'HIGH'
      }
    ];

    // Filter based on criteria
    let filtered = mockComplaints;
    
    if (criteria.customerId) {
      filtered = filtered.filter(c => c.customerId.includes(criteria.customerId!));
    }
    if (criteria.consumerNumber) {
      filtered = filtered.filter(c => c.consumerNumber.includes(criteria.consumerNumber!));
    }
    if (criteria.complaintId) {
      filtered = filtered.filter(c => c.complaintId.includes(criteria.complaintId!));
    }
    if (criteria.complaintType) {
      filtered = filtered.filter(c => c.complaintType === criteria.complaintType);
    }
    if (criteria.status) {
      filtered = filtered.filter(c => c.status === criteria.status);
    }

    return of(filtered);
  }

  // Get complaint details by ID
  getComplaintById(complaintId: string): Observable<ComplaintDetails | null> {
    return this.searchComplaints({ complaintId }).pipe(
      map(complaints => complaints.length > 0 ? complaints[0] : null)
    );
  }

  // Update complaint status
  updateComplaintStatus(complaintId: string, updateRequest: ComplaintUpdateRequest): Observable<any> {
    const url = `${this.apiUrl}/admin/complaints/${complaintId}`;
    return this.http.put(url, updateRequest);
  }

  // Assign complaint to SME
  assignComplaintToSME(complaintId: string, smeId: string, notes?: string): Observable<any> {
    const url = `${this.apiUrl}/admin/complaints/${complaintId}/assign`;
    return this.http.put(url, { assignedTo: smeId, notes, status: 'IN_PROGRESS' });
  }

  // Get available SMEs
  getAvailableSMEs(): Observable<any[]> {
    const mockSMEs = [
      { id: 'SME001', name: 'John Smith', specialization: 'BILLING', workload: 5 },
      { id: 'SME002', name: 'Sarah Johnson', specialization: 'TECHNICAL', workload: 3 },
      { id: 'SME003', name: 'Mike Wilson', specialization: 'CONNECTION', workload: 7 },
      { id: 'SME004', name: 'Lisa Brown', specialization: 'METER_READING', workload: 2 }
    ];
    return of(mockSMEs);
  }

  // Export complaints to CSV
  exportComplaintsToCSV(complaints: ComplaintDetails[]): void {
    const headers = [
      'Complaint ID',
      'Customer ID',
      'Consumer Number', 
      'Complaint Type',
      'Description',
      'Date Submitted',
      'Status',
      'Last Updated',
      'Assigned To',
      'Priority'
    ];

    const csvContent = [
      headers.join(','),
      ...complaints.map(complaint => [
        complaint.complaintId,
        complaint.customerId,
        complaint.consumerNumber,
        complaint.complaintType,
        `"${complaint.description}"`,
        complaint.dateSubmitted,
        complaint.status,
        complaint.lastUpdated,
        complaint.assignedTo || '',
        complaint.priority || ''
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `complaints-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  // Validate customer/complaint ID
  validateCustomerOrComplaintId(id: string): Observable<boolean> {
    // Mock validation - in real app, this would check against the database
    const validIds = ['CUST001', 'CUST002', 'CUST003', 'C001', 'C002', 'C003', 'C004', '1234567890123', '1234567890124', '1234567890125'];
    return of(validIds.includes(id));
  }
}