import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { CustomerService } from '../../services/customer.service';
import { Complaint } from '../../models/user.model';
import { HeaderComponent } from '../../shared/header.component';
import { FooterComponent } from '../../shared/footer.component';

@Component({
  selector: 'app-complaints',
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
  templateUrl: './complaints.component.html',
  styleUrls: ['./complaints.component.css']
})
export class ComplaintsComponent implements OnInit {
  newComplaint: Complaint = {
    type: '',
    category: '',
    description: '',
    contactMethod: '',
    contactDetails: ''
  };
  
  complaints: Complaint[] = [];
  searchComplaintId = '';
  searchResult: any = null;
  submitting = false;
  displayedColumns = ['complaintId', 'consumerNumber', 'type', 'createdAt', 'status', 'description'];

  constructor(
    private customerService: CustomerService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadComplaints();
  }

  registerComplaint() {
    this.submitting = true;
    
    this.customerService.registerComplaint(this.newComplaint).subscribe({
      next: (response) => {
        this.submitting = false;
        this.snackBar.open(
          `Complaint registered successfully! Complaint ID: ${response.complaintId}`, 
          'Close', 
          { duration: 5000 }
        );
        this.resetForm();
        this.loadComplaints();
      },
      error: (error) => {
        this.submitting = false;
        this.snackBar.open(error.error?.error || 'Failed to register complaint', 'Close', { duration: 3000 });
      }
    });
  }

  searchComplaint() {
    if (!this.searchComplaintId.trim()) {
      this.snackBar.open('Please enter a complaint ID', 'Close', { duration: 3000 });
      return;
    }

    this.customerService.getComplaintStatus(this.searchComplaintId).subscribe({
      next: (result) => {
        this.searchResult = result;
      },
      error: (error) => {
        this.snackBar.open('Complaint not found', 'Close', { duration: 3000 });
        this.searchResult = null;
      }
    });
  }

  loadComplaints() {
    // Load all complaints for admin view
    this.customerService.getComplaintHistory().subscribe({
      next: (complaints: any) => {
        this.complaints = complaints;
      },
      error: (error: any) => {
        console.error('Error loading complaints:', error);
      }
    });
  }

  resetForm() {
    this.newComplaint = {
      type: '',
      category: '',
      description: '',
      contactMethod: '',
      contactDetails: ''
    };
  }
}