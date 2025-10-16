import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { environment } from '../../../environments/environment';
import { HeaderComponent } from '../../shared/header.component';
import { FooterComponent } from '../../shared/footer.component';
import { ComplaintService, ComplaintSearchCriteria, ComplaintDetails, ComplaintUpdateRequest } from '../../services/complaint.service';

@Component({
  selector: 'app-sme',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatSnackBarModule,
    MatIconModule,
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './sme.component.html',
  styleUrls: ['./sme.component.css']
})
export class SmeComponent implements OnInit {
  // Complaint Management
  filteredComplaints: ComplaintDetails[] = [];
  selectedComplaint: ComplaintDetails | null = null;
  complaintSearchCriteria: ComplaintSearchCriteria = {};
  complaintSearchError = '';
  statusUpdateForm = {
    status: 'IN_PROGRESS',
    notes: ''
  };
  
  // Pagination
  currentComplaintPage = 1;
  complaintItemsPerPage = 10;

  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar,
    private complaintService: ComplaintService
  ) {}

  ngOnInit() {
    this.loadAssignedComplaints();
  }

  // Pagination helpers
  get paginatedComplaintsList() {
    const start = (this.currentComplaintPage - 1) * this.complaintItemsPerPage;
    return this.filteredComplaints.slice(start, start + this.complaintItemsPerPage);
  }
  
  get totalComplaintPages() {
    return Math.ceil(this.filteredComplaints.length / this.complaintItemsPerPage);
  }
  
  get complaintPageNumbers() {
    return Array.from({length: this.totalComplaintPages}, (_, i) => i + 1);
  }

  loadAssignedComplaints() {
    this.http.get<any[]>(`${environment.apiUrl}/admin/complaints`).subscribe({
      next: (complaints) => {
        this.filteredComplaints = complaints
          .filter(c => c.status === 'IN_PROGRESS' || c.status === 'PENDING')
          .map(c => ({
            complaintId: c.complaintId,
            customerId: c.customerId || 'CUST001',
            consumerNumber: c.consumerNumber,
            complaintType: c.type,
            description: c.description,
            dateSubmitted: c.createdAt || '2025-01-15',
            status: c.status,
            lastUpdated: c.updatedAt || '2025-01-15',
            assignedTo: c.assignedTo,
            notes: c.notes
          }));
      },
      error: (error) => {
        console.error('Error loading complaints:', error);
        // Use test data if API fails
        this.filteredComplaints = [
          {
            complaintId: 'C001',
            customerId: 'CUST001',
            consumerNumber: '1234567890123',
            complaintType: 'BILLING',
            description: 'Incorrect bill amount charged',
            dateSubmitted: '2025-01-15',
            status: 'PENDING',
            lastUpdated: '2025-01-15'
          }
        ];
      }
    });
  }

  searchComplaints() {
    this.complaintSearchError = '';
    this.performComplaintSearch();
  }
  
  private performComplaintSearch() {
    this.http.get<any[]>(`${environment.apiUrl}/admin/complaints`).subscribe({
      next: (complaints) => {
        let filtered = complaints.filter(c => c.status === 'IN_PROGRESS' || c.status === 'PENDING');
        
        if (this.complaintSearchCriteria.customerId) {
          filtered = filtered.filter(c => 
            c.consumerNumber?.includes(this.complaintSearchCriteria.customerId!) ||
            c.customerId?.includes(this.complaintSearchCriteria.customerId!)
          );
        }
        
        if (this.complaintSearchCriteria.complaintId) {
          filtered = filtered.filter(c => c.complaintId?.includes(this.complaintSearchCriteria.complaintId!));
        }
        
        if (this.complaintSearchCriteria.complaintType) {
          filtered = filtered.filter(c => c.type === this.complaintSearchCriteria.complaintType);
        }
        
        this.filteredComplaints = filtered.map(c => ({
          complaintId: c.complaintId,
          customerId: c.customerId || 'CUST001',
          consumerNumber: c.consumerNumber,
          complaintType: c.type,
          description: c.description,
          dateSubmitted: c.createdAt || '2025-01-15',
          status: c.status,
          lastUpdated: c.updatedAt || '2025-01-15',
          assignedTo: c.assignedTo,
          notes: c.notes
        }));
        
        this.currentComplaintPage = 1;
      },
      error: (error) => {
        console.error('Error searching complaints:', error);
        this.filteredComplaints = [];
      }
    });
  }
  
  clearComplaintFilters() {
    this.complaintSearchCriteria = {};
    this.complaintSearchError = '';
    this.currentComplaintPage = 1;
    this.selectedComplaint = null;
    this.loadAssignedComplaints();
  }
  
  viewComplaintDetails(complaint: ComplaintDetails) {
    this.selectedComplaint = complaint;
    this.statusUpdateForm = {
      status: complaint.status === 'OPEN' ? 'IN_PROGRESS' : 'RESOLVED',
      notes: ''
    };
  }
  
  quickResolve(complaint: ComplaintDetails) {
    const notes = prompt(`Resolve complaint ${complaint.complaintId}:\n\nPlease provide resolution notes:`);
    
    if (notes && notes.trim()) {
      const updateRequest: ComplaintUpdateRequest = {
        status: 'RESOLVED',
        notes: notes.trim()
      };
      
      this.complaintService.updateComplaintStatus(complaint.complaintId, updateRequest).subscribe({
        next: () => {
          this.snackBar.open(`Complaint ${complaint.complaintId} resolved successfully`, 'Close', { duration: 3000 });
          // Remove from list as it's now resolved
          this.filteredComplaints = this.filteredComplaints.filter(c => c.complaintId !== complaint.complaintId);
        },
        error: (error) => {
          console.error('Error resolving complaint:', error);
          this.snackBar.open('Error resolving complaint', 'Close', { duration: 3000 });
        }
      });
    }
  }
  
  updateComplaintStatus() {
    if (!this.selectedComplaint || !this.statusUpdateForm.status) {
      this.snackBar.open('Please select a status', 'Close', { duration: 3000 });
      return;
    }
    
    if (!this.statusUpdateForm.notes.trim()) {
      this.snackBar.open('Please provide notes for the status update', 'Close', { duration: 3000 });
      return;
    }
    
    const updateRequest: ComplaintUpdateRequest = {
      status: this.statusUpdateForm.status,
      notes: this.statusUpdateForm.notes.trim()
    };
    
    this.complaintService.updateComplaintStatus(this.selectedComplaint.complaintId, updateRequest).subscribe({
      next: () => {
        this.snackBar.open('Complaint status updated successfully', 'Close', { duration: 3000 });
        
        // Update local data
        this.selectedComplaint!.status = this.statusUpdateForm.status;
        this.selectedComplaint!.lastUpdated = new Date().toISOString().split('T')[0];
        this.selectedComplaint!.notes = this.statusUpdateForm.notes;
        
        // If resolved, remove from list
        if (this.statusUpdateForm.status === 'RESOLVED') {
          this.filteredComplaints = this.filteredComplaints.filter(c => c.complaintId !== this.selectedComplaint!.complaintId);
        } else {
          // Update in filtered list
          const index = this.filteredComplaints.findIndex(c => c.complaintId === this.selectedComplaint!.complaintId);
          if (index !== -1) {
            this.filteredComplaints[index] = { ...this.selectedComplaint! };
          }
        }
        
        this.selectedComplaint = null;
      },
      error: (error) => {
        console.error('Error updating complaint:', error);
        this.snackBar.open('Error updating complaint status', 'Close', { duration: 3000 });
      }
    });
  }
  
  exportComplaints() {
    if (this.filteredComplaints.length === 0) {
      this.snackBar.open('No complaints to export', 'Close', { duration: 3000 });
      return;
    }
    
    this.complaintService.exportComplaintsToCSV(this.filteredComplaints);
    this.snackBar.open('Complaints exported successfully', 'Close', { duration: 3000 });
  }
  
  // Pagination Methods
  goToComplaintPage(page: number) {
    if (page >= 1 && page <= this.totalComplaintPages) {
      this.currentComplaintPage = page;
    }
  }
  
  previousComplaintPage() {
    if (this.currentComplaintPage > 1) {
      this.currentComplaintPage--;
    }
  }
  
  nextComplaintPage() {
    if (this.currentComplaintPage < this.totalComplaintPages) {
      this.currentComplaintPage++;
    }
  }
}