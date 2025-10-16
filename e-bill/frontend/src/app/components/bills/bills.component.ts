import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../services/customer.service';
import { Bill } from '../../models/user.model';
import { HeaderComponent } from '../../shared/header.component';
import { FooterComponent } from '../../shared/footer.component';
import jsPDF from 'jspdf';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-bills',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './bills.component.html',
  styleUrls: ['./bills.component.css']
})
export class BillsComponent implements OnInit, OnDestroy {
  private routerSubscription: Subscription = new Subscription();
  bills: Bill[] = [];
  selectedBills: number[] = [];
  displayedColumns = ['select', 'billNumber', 'billingPeriod', 'dueDate', 'amount', 'status', 'actions'];
  startDate: Date | null = null;
  endDate: Date | null = null;

  constructor(
    private customerService: CustomerService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadBills();
    
    // Listen for navigation events to refresh bills when returning from payment
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        if (event.url === '/bills') {
          this.loadBills();
        }
      });
  }

  ngOnDestroy() {
    this.routerSubscription.unsubscribe();
  }



  loadBills() {
    const startDateStr = this.startDate ? this.startDate.toISOString().split('T')[0] : undefined;
    const endDateStr = this.endDate ? this.endDate.toISOString().split('T')[0] : undefined;
    
    if (startDateStr || endDateStr) {
      this.customerService.getBillHistory(startDateStr, endDateStr).subscribe({
        next: (bills) => {
          this.bills = this.updateBillStatusFromLocalStorage(bills);
        },
        error: (error) => {
          console.error('Error loading bills:', error);
        }
      });
    } else {
      this.customerService.getBills().subscribe({
        next: (bills) => {
          this.bills = this.updateBillStatusFromLocalStorage(bills);
        },
        error: (error) => {
          console.error('Error loading bills:', error);
          // Add test data if API fails
          this.bills = this.updateBillStatusFromLocalStorage(this.getTestBills());
        }
      });
    }
  }

  updateBillStatusFromLocalStorage(bills: Bill[]): Bill[] {
    const paidBills = JSON.parse(localStorage.getItem('paidBills') || '[]');
    return bills.map(bill => {
      if (paidBills.includes(bill.id)) {
        return { ...bill, status: 'PAID' };
      }
      return bill;
    });
  }

  getTestBills(): Bill[] {
    return [
      {
        id: 1,
        consumerNumber: '1234567890123',
        billNumber: 'BILL001',
        billingPeriod: 'Jan 2024',
        billDate: '2024-01-01',
        dueDate: '2024-01-31',
        amount: 1500,
        status: 'UNPAID',
        connectionType: 'RESIDENTIAL',
        unitsConsumed: 150,
        billMonth: 'January 2024'
      },
      {
        id: 2,
        consumerNumber: '1234567890123',
        billNumber: 'BILL002',
        billingPeriod: 'Feb 2024',
        billDate: '2024-02-01',
        dueDate: '2024-02-29',
        amount: 1200,
        status: 'UNPAID',
        connectionType: 'RESIDENTIAL',
        unitsConsumed: 120,
        billMonth: 'February 2024'
      },
      {
        id: 3,
        consumerNumber: '1234567890123',
        billNumber: 'BILL003',
        billingPeriod: 'Dec 2023',
        billDate: '2023-12-01',
        dueDate: '2023-12-31',
        amount: 1800,
        status: 'PAID',
        connectionType: 'RESIDENTIAL',
        unitsConsumed: 180,
        billMonth: 'December 2023'
      }
    ];
  }

  clearFilters() {
    this.startDate = null;
    this.endDate = null;
    this.loadBills();
  }

  toggleBill(billId: number) {
    const index = this.selectedBills.indexOf(billId);
    if (index > -1) {
      this.selectedBills.splice(index, 1);
    } else {
      this.selectedBills.push(billId);
    }
  }

  toggleAll(event: any) {
    if (event.checked) {
      this.selectedBills = this.bills.filter(bill => bill.status !== 'PAID').map(bill => bill.id);
    } else {
      this.selectedBills = [];
    }
  }

  isAllSelected(): boolean {
    const unpaidBills = this.bills.filter(bill => bill.status !== 'PAID');
    return unpaidBills.length > 0 && this.selectedBills.length === unpaidBills.length;
  }

  getTotalAmount(): number {
    return this.bills
      .filter(bill => this.selectedBills.includes(bill.id))
      .reduce((total, bill) => total + bill.amount, 0);
  }

  getUnpaidBillsCount(): number {
    return this.bills.filter(b => b.status === 'UNPAID').length;
  }

  getPaidBillsCount(): number {
    return this.bills.filter(b => b.status === 'PAID').length;
  }

  getTotalBillAmount(): number {
    return this.bills.reduce((sum, b) => sum + b.amount, 0);
  }

  proceedToPayment() {
    this.router.navigate(['/payment'], { 
      state: { 
        selectedBills: this.selectedBills,
        totalAmount: this.getTotalAmount()
      }
    });
  }
  
  downloadBill(bill: Bill) {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('ELECTRICITY BILL', 20, 30);
    
    doc.setFontSize(12);
    doc.text(`Bill Number: ${bill.billNumber}`, 20, 50);
    doc.text(`Consumer Number: ${bill.consumerNumber}`, 20, 65);
    doc.text(`Billing Period: ${bill.billingPeriod}`, 20, 80);
    doc.text(`Bill Date: ${bill.billDate}`, 20, 95);
    doc.text(`Due Date: ${bill.dueDate}`, 20, 110);
    doc.text(`Amount: Rs. ${bill.amount}`, 20, 125);
    doc.text(`Status: ${bill.status}`, 20, 140);
    
    doc.save(`bill-${bill.billNumber}.pdf`);
  }
  
  generateInvoice(bill: Bill) {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('PAYMENT INVOICE', 20, 30);
    
    doc.setFontSize(12);
    doc.text(`Invoice No: INV-${bill.billNumber}`, 20, 50);
    doc.text(`Bill Number: ${bill.billNumber}`, 20, 65);
    doc.text(`Consumer Number: ${bill.consumerNumber}`, 20, 80);
    doc.text(`Billing Period: ${bill.billingPeriod}`, 20, 95);
    doc.text(`Amount Paid: Rs. ${bill.amount}`, 20, 110);
    doc.text(`Payment Status: ${bill.status}`, 20, 125);
    doc.text(`Payment Date: ${bill.billDate}`, 20, 140);
    doc.text('Thank you for your payment!', 20, 160);
    
    doc.save(`invoice-${bill.billNumber}.pdf`);
  }
}