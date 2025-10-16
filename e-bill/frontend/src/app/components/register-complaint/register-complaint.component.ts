import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { CustomerService } from '../../services/customer.service';
import { AuthService } from '../../services/auth.service';
import { HeaderComponent } from '../../shared/header.component';
import { FooterComponent } from '../../shared/footer.component';

@Component({
  selector: 'app-register-complaint',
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
  templateUrl: './register-complaint.component.html',
  styleUrls: ['./register-complaint.component.css']
})
export class RegisterComplaintComponent implements OnInit {
  complaint = {
    type: '',
    category: '',
    description: '',
    contactMethod: 'email',
    contactDetails: ''
  };

  complaintTypes = [
    { value: 'BILLING', label: 'Billing Issue' },
    { value: 'POWER_OUTAGE', label: 'Power Outage' },
    { value: 'METER_READING', label: 'Meter Reading Issue' },
    { value: 'CONNECTION', label: 'Connection Issue' },
    { value: 'TECHNICAL', label: 'Technical Issue' }
  ];

  categories: { [key: string]: string[] } = {
    'BILLING': ['Incorrect Bill Amount', 'Payment Issues', 'Bill Not Received', 'Duplicate Charges'],
    'POWER_OUTAGE': ['Scheduled Outage', 'Unscheduled Outage', 'Frequent Outages', 'Voltage Fluctuation'],
    'METER_READING': ['Meter Not Working', 'Incorrect Reading', 'Meter Tampering', 'Digital Display Issue'],
    'CONNECTION': ['New Connection', 'Disconnection Request', 'Reconnection', 'Load Enhancement'],
    'TECHNICAL': ['Wiring Issues', 'Transformer Problem', 'Street Light Issue', 'Other Technical']
  };

  availableCategories: string[] = [];
  submitting = false;
  currentUser: any;

  constructor(
    private customerService: CustomerService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (this.currentUser) {
      this.complaint.contactDetails = this.currentUser.email || '';
    }
  }

  onComplaintTypeChange() {
    this.availableCategories = this.categories[this.complaint.type] || [];
    this.complaint.category = '';
  }

  validateForm(): boolean {
    if (!this.complaint.type) {
      this.snackBar.open('Please select a complaint type', 'Close', { duration: 3000 });
      return false;
    }
    if (!this.complaint.category) {
      this.snackBar.open('Please select a category', 'Close', { duration: 3000 });
      return false;
    }
    if (!this.complaint.description || this.complaint.description.length < 10) {
      this.snackBar.open('Please provide a detailed description (minimum 10 characters)', 'Close', { duration: 3000 });
      return false;
    }
    if (!this.complaint.contactDetails) {
      this.snackBar.open('Please provide contact details', 'Close', { duration: 3000 });
      return false;
    }
    return true;
  }

  submitComplaint() {
    if (!this.validateForm()) return;

    this.submitting = true;
    
    this.customerService.registerComplaint(this.complaint).subscribe({
      next: (response) => {
        this.submitting = false;
        this.showConfirmation(response);
      },
      error: (error) => {
        this.submitting = false;
        this.snackBar.open(error.error?.message || 'Failed to register complaint', 'Close', { duration: 3000 });
      }
    });
  }

  showConfirmation(response: any) {
    const estimatedTime = this.getEstimatedResolutionTime(this.complaint.type);
    
    this.snackBar.open(
      `Complaint registered successfully! ID: ${response.complaintId}. Estimated resolution: ${estimatedTime}`,
      'Close',
      { duration: 8000 }
    );

    setTimeout(() => {
      this.router.navigate(['/dashboard']);
    }, 2000);
  }

  getEstimatedResolutionTime(type: string): string {
    const timeMap: { [key: string]: string } = {
      'BILLING': '2-3 business days',
      'POWER_OUTAGE': '4-6 hours',
      'METER_READING': '1-2 business days',
      'CONNECTION': '5-7 business days',
      'TECHNICAL': '1-3 business days'
    };
    return timeMap[type] || '3-5 business days';
  }

  resetForm() {
    this.complaint = {
      type: '',
      category: '',
      description: '',
      contactMethod: 'email',
      contactDetails: this.currentUser?.email || ''
    };
    this.availableCategories = [];
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }
}