import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { CustomerService } from '../../services/customer.service';
import { Payment } from '../../models/user.model';
import { HeaderComponent } from '../../shared/header.component';
import { FooterComponent } from '../../shared/footer.component';

@Component({
  selector: 'app-payment',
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
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {
  selectedBills: number[] = [];
  totalAmount: number = 0;
  processing = false;
  
  payment: Payment = {
    billIds: [],
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolderName: '',
    totalAmount: 0
  };

  constructor(
    private customerService: CustomerService,
    public router: Router,
    private snackBar: MatSnackBar
  ) {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.selectedBills = navigation.extras.state['selectedBills'] || [];
      this.totalAmount = navigation.extras.state['totalAmount'] || 0;
    }
  }

  ngOnInit() {
    if (this.selectedBills.length === 0) {
      this.loadUnpaidBills();
    }
    this.payment.billIds = this.selectedBills;
    this.payment.totalAmount = this.totalAmount;
  }

  loadUnpaidBills() {
    this.customerService.getUnpaidBills().subscribe({
      next: (bills) => {
        this.selectedBills = bills.map(bill => bill.id);
        this.totalAmount = bills.reduce((total, bill) => total + bill.amount, 0);
        this.payment.billIds = this.selectedBills;
        this.payment.totalAmount = this.totalAmount;
      },
      error: (error) => {
        console.error('Error loading unpaid bills:', error);
      }
    });
  }

  processPayment() {
    if (this.selectedBills.length === 0) {
      this.snackBar.open('No bills selected for payment', 'Close', { duration: 3000 });
      return;
    }

    // Validate form fields
    if (!this.payment.cardHolderName || !this.payment.cardNumber || !this.payment.expiryDate || !this.payment.cvv) {
      this.snackBar.open('Please fill all required fields', 'Close', { duration: 3000 });
      return;
    }

    this.processing = true;
    
    // Actual API call
    this.customerService.processPayment(this.payment).subscribe({
      next: (response) => {
        this.processing = false;
        this.showPaymentConfirmation(response);
      },
      error: (error) => {
        this.processing = false;
        this.snackBar.open(error.error?.error || 'Payment failed', 'Close', { duration: 3000 });
      }
    });
  }

  showPaymentConfirmation(response: any) {
    this.snackBar.open('✅ Payment Successful! Redirecting to bills...', 'Close', { 
      duration: 3000,
      panelClass: ['success-snackbar']
    });
    
    // Show colorful confirmation dialog
    this.showColorfulConfirmation(response);
    
    setTimeout(() => {
      this.router.navigate(['/bills']);
    }, 3000);
  }

  showColorfulConfirmation(response: any) {
    // Create colorful confirmation dialog
    const confirmationHtml = `
      <div style="
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        padding: 2rem;
        border-radius: 15px;
        text-align: center;
        font-family: 'Segoe UI', sans-serif;
        box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
        max-width: 400px;
        margin: 0 auto;
      ">
        <div style="font-size: 3rem; margin-bottom: 1rem;">🎉</div>
        <h2 style="margin: 0 0 1rem 0; font-size: 1.5rem;">Payment Successful!</h2>
        <div style="background: rgba(255,255,255,0.2); padding: 1rem; border-radius: 10px; margin: 1rem 0;">
          <p style="margin: 0.5rem 0;"><strong>Payment ID:</strong> ${response.paymentId}</p>
          <p style="margin: 0.5rem 0;"><strong>Transaction ID:</strong> ${response.transactionId}</p>
          <p style="margin: 0.5rem 0;"><strong>Amount Paid:</strong> ₹${response.amount}</p>
          <p style="margin: 0.5rem 0;"><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
        </div>
        <p style="margin: 1rem 0 0 0; opacity: 0.9;">Thank you for your payment!</p>
      </div>
    `;
    
    // Create and show modal
    const modal = document.createElement('div');
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
    `;
    modal.innerHTML = confirmationHtml;
    document.body.appendChild(modal);
    
    // Auto close after 3 seconds
    setTimeout(() => {
      document.body.removeChild(modal);
    }, 3000);
  }
}