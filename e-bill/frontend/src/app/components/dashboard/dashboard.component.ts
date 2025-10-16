import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth.service';
import { CustomerService } from '../../services/customer.service';
import { User, Bill } from '../../models/user.model';
import { HeaderComponent } from '../../shared/header.component';
import { FooterComponent } from '../../shared/footer.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  profile: any = null;
  currentBill: Bill | null = null;

  constructor(
    private authService: AuthService,
    private customerService: CustomerService,
    public router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    
    // Load actual customer data from the logged-in user
    if (this.currentUser) {
      this.loadCustomerData();
    }
    
    this.loadCurrentBill();
  }

  loadCustomerData() {
    // First try to get customer data from auth service (stored during login)
    const customerData = this.authService.getCustomerData();
    if (customerData) {
      this.profile = customerData;
    } else {
      // Fallback: try to load from customer service
      this.loadProfile();
    }
  }

  loadProfile() {
    // Always set profile data from current user first
    this.profile = this.getMockProfile();
    
    // Then try to load from API to update with real data
    this.customerService.getProfile().subscribe({
      next: (profile) => {
        if (profile) {
          this.profile = profile;
        }
      },
      error: (error) => {
        console.error('Error loading profile:', error);
        // Keep the mock profile data we already set
      }
    });
  }

  getMockProfile() {
    return {
      consumerNumber: this.currentUser?.consumerNumber || '1234567890123',
      fullName: this.currentUser?.name || 'John Doe',
      email: this.currentUser?.email || 'john.doe@example.com',
      mobileNumber: '+91-9876543210',
      customerType: 'RESIDENTIAL',
      electricalSection: 'Office',
      address: '123 Main Street, City, State - 123456',
      connectionStatus: 'ACTIVE'
    };
  }

  loadCurrentBill() {
    this.customerService.getUnpaidBills().subscribe({
      next: (bills) => {
        this.currentBill = bills.length > 0 ? bills[0] : null;
      },
      error: (error) => {
        console.error('Error loading current bill:', error);
        // Provide mock current bill when API fails
        this.currentBill = this.getMockCurrentBill();
      }
    });
  }

  getMockCurrentBill() {
    return {
      id: 1,
      consumerNumber: '1234567890123',
      billNumber: 'BILL001',
      billingPeriod: 'January 2024',
      billDate: '2024-01-01',
      dueDate: '2024-01-31',
      amount: 1500,
      status: 'UNPAID',
      connectionType: 'RESIDENTIAL',
      unitsConsumed: 150,
      billMonth: 'January 2024'
    };
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}