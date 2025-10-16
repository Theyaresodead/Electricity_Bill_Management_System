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
  selector: 'app-admin',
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
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  customers: any[] = [];
  bills: any[] = [];
  complaints: any[] = [];
  activeTab = 'customers';
  
  // Complaint Management
  filteredComplaints: ComplaintDetails[] = [];
  selectedComplaint: ComplaintDetails | null = null;
  complaintSearchCriteria: ComplaintSearchCriteria = {};
  complaintSearchError = '';
  availableSMEs: any[] = [];
  statusUpdateForm = {
    status: '',
    notes: '',
    assignedTo: ''
  };
  
  // Complaint Pagination
  currentComplaintPage = 1;
  complaintItemsPerPage = 10;
  
  // UI State
  showAddCustomer = false;
  showAddBill = false;
  showEditCustomer = false;
  showBillHistory = false;
  
  // Forms
  newCustomer: any = {
    consumerNumber: '',
    fullName: '',
    email: '',
    mobileNumber: '',
    userId: '',
    password: '',
    customerType: 'RESIDENTIAL',
    electricalSection: 'Office',
    address: ''
  };
  
  newBill: any = {
    consumerNumber: '',
    billingPeriod: '',
    billDate: '',
    dueDate: '',
    disconnectionDate: '',
    amount: 0,
    lateFee: 0,
    status: 'UNPAID'
  };
  
  editingCustomer: any = null;
  
  // Search and Filter
  searchQuery = '';
  filterSection = '';
  filterType = '';
  allCustomers: any[] = [];
  
  // Pagination
  currentPage = 1;
  itemsPerPage = 10;
  totalItems = 0;
  
  // Bill History
  billHistoryCustomer: any = null;
  customerBills: any[] = [];
  billSearchQuery = '';
  billStatusFilter = '';
  billPeriodFilter = '';
  
  // Validation Errors
  consumerNumberError = '';
  nameError = '';
  mobileError = '';
  billError = '';
  
  customerColumns = ['consumerNumber', 'fullName', 'email', 'connectionStatus', 'actions'];
  billColumns = ['billId', 'billingPeriod', 'billDate', 'dueDate', 'amount', 'status', 'actions'];
  complaintColumns = ['complaintId', 'consumerNumber', 'type', 'description', 'status', 'actions'];
  
  // Pagination helpers
  get paginatedCustomers() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.customers.slice(start, start + this.itemsPerPage);
  }
  
  get totalPages() {
    return Math.ceil(this.customers.length / this.itemsPerPage);
  }
  
  get pageNumbers() {
    return Array.from({length: this.totalPages}, (_, i) => i + 1);
  }
  
  // Complaint Pagination helpers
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

  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar,
    private complaintService: ComplaintService
  ) {}

  ngOnInit() {
    this.loadCustomers();
    this.loadBills();
    this.loadComplaints();
    this.loadAvailableSMEs();
    
    // Add test data to ensure tables are visible
    this.addTestData();
    
    // Initialize complaint search to show all complaints
    setTimeout(() => this.performComplaintSearch(), 100);
  }
  
  addTestData() {
    // Test customers
    if (this.customers.length === 0) {
      this.customers = [
        {
          id: 1,
          consumerNumber: '1234567890123',
          fullName: 'John Doe',
          email: 'john@example.com',
          connectionStatus: 'ACTIVE',
          customerType: 'RESIDENTIAL',
          electricalSection: 'Office'
        }
      ];
      this.allCustomers = [...this.customers];
    }
    
    // Test bills - update status from localStorage
    if (this.bills.length === 0) {
      this.bills = this.updateBillStatusFromLocalStorage(this.getTestBills());
    }
    
    // Test complaints
    if (this.complaints.length === 0) {
      this.complaints = [
        {
          complaintId: 'C001',
          consumerNumber: '1234567890123',
          type: 'BILLING',
          description: 'Incorrect bill amount charged',
          status: 'PENDING'
        },
        {
          complaintId: 'C002',
          consumerNumber: '1234567890124',
          type: 'TECHNICAL',
          description: 'Power outage in my area',
          status: 'IN_PROGRESS'
        }
      ];
    }
  }

  loadCustomers() {
    this.http.get<any>(`${environment.apiUrl}/admin/customers`).subscribe({
      next: (response) => {
        this.allCustomers = response.content || response;
        this.customers = this.allCustomers;
      },
      error: (error) => console.error('Error loading customers:', error)
    });
  }
  
  filterCustomers() {
    this.applyFilters();
  }
  
  editCustomer(customer: any) {
    this.editingCustomer = { ...customer };
    this.showEditCustomer = true;
  }
  
  updateCustomer() {
    this.http.put(`${environment.apiUrl}/admin/customers/${this.editingCustomer.id}`, this.editingCustomer).subscribe({
      next: (response) => {
        this.snackBar.open('Customer updated successfully', 'Close', { duration: 3000 });
        this.loadCustomers();
        this.showEditCustomer = false;
        this.editingCustomer = null;
      },
      error: (error) => {
        this.snackBar.open('Error updating customer', 'Close', { duration: 3000 });
      }
    });
  }

  loadBills() {
    this.http.get<any[]>(`${environment.apiUrl}/admin/bills`).subscribe({
      next: (bills) => {
        this.bills = this.updateBillStatusFromLocalStorage(bills);
      },
      error: (error) => {
        console.error('Error loading bills:', error);
        // Load test bills and update their status
        this.bills = this.updateBillStatusFromLocalStorage(this.getTestBills());
      }
    });
  }

  updateBillStatusFromLocalStorage(bills: any[]): any[] {
    const paidBills = JSON.parse(localStorage.getItem('paidBills') || '[]');
    return bills.map(bill => {
      if (paidBills.includes(bill.id)) {
        return { ...bill, status: 'PAID' };
      }
      return bill;
    });
  }

  getTestBills(): any[] {
    return [
      {
        id: 1,
        billNumber: 'BILL001',
        consumerNumber: '1234567890123',
        amount: 1500,
        status: 'UNPAID',
        billingPeriod: 'Jan 2024',
        billDate: '2024-01-01',
        dueDate: '2024-01-31'
      },
      {
        id: 2,
        billNumber: 'BILL002',
        consumerNumber: '1234567890123',
        amount: 1200,
        status: 'UNPAID',
        billingPeriod: 'Feb 2024',
        billDate: '2024-02-01',
        dueDate: '2024-02-29'
      },
      {
        id: 3,
        billNumber: 'BILL003',
        consumerNumber: '1234567890123',
        amount: 1800,
        status: 'PAID',
        billingPeriod: 'Dec 2023',
        billDate: '2023-12-01',
        dueDate: '2023-12-31'
      }
    ];
  }

  loadComplaints() {
    this.http.get<any[]>(`${environment.apiUrl}/admin/complaints`).subscribe({
      next: (complaints) => {
        this.complaints = complaints;
        console.log('Loaded complaints:', complaints);
      },
      error: (error) => {
        console.error('Error loading complaints:', error);
        // Add some test data if API fails
        this.complaints = [
          {
            complaintId: 'C001',
            consumerNumber: '1234567890123',
            type: 'BILLING',
            description: 'Incorrect bill amount charged',
            status: 'PENDING'
          },
          {
            complaintId: 'C002', 
            consumerNumber: '1234567890124',
            type: 'TECHNICAL',
            description: 'Power outage in my area',
            status: 'IN_PROGRESS'
          }
        ];
      }
    });
  }

  addCustomer() {
    console.log('Add customer button clicked!');
    console.log('Adding customer:', this.newCustomer);
    
    // Add customer to local array immediately for testing
    const newId = this.customers.length + 1;
    const customerToAdd = {
      id: newId,
      ...this.newCustomer,
      connectionStatus: 'ACTIVE'
    };
    
    this.customers.push(customerToAdd);
    this.allCustomers.push(customerToAdd);
    
    this.snackBar.open('Customer added successfully (local)', 'Close', { duration: 3000 });
    this.showAddCustomer = false;
    this.resetCustomerForm();
    
    // Also try API call
    this.http.post(`${environment.apiUrl}/admin/customers`, this.newCustomer).subscribe({
      next: (response) => {
        console.log('API call successful:', response);
      },
      error: (error) => {
        console.error('API call failed:', error);
      }
    });
  }

  addBill() {
    if (!this.validateBillForm()) {
      return;
    }
    
    // Validate consumer exists
    const customerExists = this.allCustomers.find(c => c.consumerNumber === this.newBill.consumerNumber);
    if (!customerExists) {
      this.billError = 'Consumer Number does not exist in the system';
      return;
    }
    
    // Make actual API call
    this.http.post(`${environment.apiUrl}/admin/bills`, this.newBill).subscribe({
      next: (response: any) => {
        console.log('API call successful:', response);
        
        // Add to local array for immediate UI update
        this.bills.push(response.bill);
        
        const confirmationMessage = `Bill added successfully!\n\nBill Number: ${response.bill.billNumber}\nConsumer Number: ${this.newBill.consumerNumber}\nBilling Period: ${this.newBill.billingPeriod}\nAmount: ₹${this.newBill.amount}`;
        
        this.snackBar.open('✅ Bill added successfully!', 'Close', { duration: 3000 });
        alert(confirmationMessage);
        
        this.showAddBill = false;
        this.resetBillForm();
        
        // Refresh bills list
        this.loadBills();
      },
      error: (error) => {
        console.error('API call failed:', error);
        this.snackBar.open('Error adding bill: ' + (error.error?.error || 'Unknown error'), 'Close', { duration: 5000 });
      }
    });
  }

  toggleConnection(consumerNumber: string) {
    console.log('Toggle connection clicked!', consumerNumber);
    
    // Update local array immediately
    const customer = this.customers.find(c => c.consumerNumber === consumerNumber);
    if (customer) {
      customer.connectionStatus = customer.connectionStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
      this.snackBar.open(`Connection status updated to ${customer.connectionStatus}`, 'Close', { duration: 3000 });
    }
    
    // Also try API call
    this.http.put(`${environment.apiUrl}/admin/customers/${consumerNumber}/toggle-connection`, {}).subscribe({
      next: (response) => {
        console.log('API call successful:', response);
      },
      error: (error) => {
        console.error('API call failed:', error);
      }
    });
  }



  resetCustomerForm() {
    this.newCustomer = {
      consumerNumber: '',
      fullName: '',
      email: '',
      mobileNumber: '',
      userId: '',
      password: '',
      customerType: 'RESIDENTIAL',
      electricalSection: 'Office',
      address: ''
    };
  }

  resetBillForm() {
    this.newBill = {
      consumerNumber: '',
      billingPeriod: '',
      billDate: '',
      dueDate: '',
      disconnectionDate: '',
      amount: 0,
      lateFee: 0,
      status: 'UNPAID'
    };
    this.billError = '';
  }

  validateConsumerNumber(event: any) {
    const value = event.target.value;
    if (!/^[0-9]*$/.test(value)) {
      this.consumerNumberError = 'Consumer number must contain only digits';
      event.target.value = value.replace(/[^0-9]/g, '');
      this.newCustomer.consumerNumber = event.target.value;
    } else if (value.length > 13) {
      this.consumerNumberError = 'Consumer number cannot exceed 13 digits';
    } else if (value.length > 0 && value.length < 13) {
      this.consumerNumberError = 'Consumer number must be exactly 13 digits';
    } else {
      this.consumerNumberError = '';
    }
  }

  validateName(event: any) {
    const value = event.target.value;
    if (!/^[a-zA-Z\s]*$/.test(value)) {
      this.nameError = 'Name must contain only letters and spaces';
      event.target.value = value.replace(/[^a-zA-Z\s]/g, '');
      this.newCustomer.fullName = event.target.value;
    } else {
      this.nameError = '';
    }
  }

  validateMobile(event: any) {
    const value = event.target.value;
    if (!/^[0-9]*$/.test(value)) {
      this.mobileError = 'Mobile number must contain only digits';
      event.target.value = value.replace(/[^0-9]/g, '');
      this.newCustomer.mobileNumber = event.target.value;
    } else if (value.length > 10) {
      this.mobileError = 'Mobile number cannot exceed 10 digits';
    } else if (value.length > 0 && value.length < 10) {
      this.mobileError = 'Mobile number must be exactly 10 digits';
    } else {
      this.mobileError = '';
    }
  }

  showTab(tabName: string) {
    this.activeTab = tabName;
    
    // Refresh data when switching tabs
    if (tabName === 'bills') {
      this.loadBills();
    } else if (tabName === 'customers') {
      this.loadCustomers();
    }
  }
  
  // Search and Filter Methods
  searchCustomers() {
    if (!this.searchQuery.trim()) {
      this.customers = [...this.allCustomers];
    } else {
      this.customers = this.allCustomers.filter(customer => 
        customer.consumerNumber.includes(this.searchQuery) ||
        customer.fullName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        customer.email.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }
    this.applyFilters();
    this.currentPage = 1;
  }
  
  applyFilters() {
    let filtered = this.searchQuery ? this.customers : [...this.allCustomers];
    
    if (this.filterSection) {
      filtered = filtered.filter(c => c.electricalSection === this.filterSection);
    }
    
    if (this.filterType) {
      filtered = filtered.filter(c => c.customerType === this.filterType);
    }
    
    this.customers = filtered;
    this.totalItems = this.customers.length;
  }
  
  clearFilters() {
    this.searchQuery = '';
    this.filterSection = '';
    this.filterType = '';
    this.customers = [...this.allCustomers];
    this.currentPage = 1;
  }
  
  // Pagination Methods
  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }
  
  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
  
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }
  
  // Customer Management Methods
  searchAndEditCustomer() {
    if (!this.searchQuery.trim()) {
      this.snackBar.open('Please enter Customer ID, Consumer Number, or Name to search', 'Close', { duration: 3000 });
      return;
    }
    
    const customer = this.allCustomers.find(c => 
      c.consumerNumber === this.searchQuery ||
      c.customerId === this.searchQuery ||
      c.fullName.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
    
    if (customer) {
      this.editCustomer(customer);
    } else {
      this.snackBar.open('Customer not found', 'Close', { duration: 3000 });
    }
  }
  
  confirmDisconnectReconnect(customer: any, action: string) {
    const message = `Are you sure you want to ${action.toLowerCase()} this customer?`;
    if (confirm(message)) {
      this.toggleConnection(customer.consumerNumber);
    }
  }
  
  // Bill Management Methods
  searchCustomerForBills() {
    if (!this.billSearchQuery.trim()) {
      this.snackBar.open('Please enter Customer ID or Consumer Number', 'Close', { duration: 3000 });
      return;
    }
    
    const customer = this.allCustomers.find(c => 
      c.consumerNumber === this.billSearchQuery ||
      c.customerId === this.billSearchQuery
    );
    
    if (customer) {
      this.billHistoryCustomer = customer;
      this.loadCustomerBills(customer.consumerNumber);
      this.showBillHistory = true;
    } else {
      this.snackBar.open('Customer not found', 'Close', { duration: 3000 });
    }
  }
  
  loadCustomerBills(consumerNumber: string) {
    // Mock bill data for the customer
    this.customerBills = [
      {
        billId: 'BILL001',
        billingPeriod: 'Jan 2024',
        billDate: '2024-01-01',
        dueDate: '2024-01-31',
        amount: 1500,
        lateFee: 0,
        status: 'PAID',
        paymentDate: '2024-01-25'
      },
      {
        billId: 'BILL002',
        billingPeriod: 'Feb 2024',
        billDate: '2024-02-01',
        dueDate: '2024-02-29',
        amount: 1200,
        lateFee: 50,
        status: 'UNPAID',
        paymentDate: null
      }
    ];
    
    this.applyBillFilters();
  }
  
  applyBillFilters() {
    let filtered = [...this.customerBills];
    
    if (this.billStatusFilter) {
      filtered = filtered.filter(b => b.status === this.billStatusFilter);
    }
    
    if (this.billPeriodFilter) {
      filtered = filtered.filter(b => b.billingPeriod.includes(this.billPeriodFilter));
    }
    
    this.customerBills = filtered;
  }
  
  validateBillForm(): boolean {
    this.billError = '';
    
    if (!this.newBill.consumerNumber) {
      this.billError = 'Consumer Number is required';
      return false;
    }
    
    if (!this.newBill.billingPeriod) {
      this.billError = 'Billing Period is required';
      return false;
    }
    
    if (!this.newBill.billDate || !this.newBill.dueDate) {
      this.billError = 'Bill Date and Due Date are required';
      return false;
    }
    
    if (new Date(this.newBill.billDate) >= new Date(this.newBill.dueDate)) {
      this.billError = 'Bill Date must be before Due Date';
      return false;
    }
    
    if (this.newBill.amount <= 0) {
      this.billError = 'Bill Amount must be a positive number';
      return false;
    }
    
    // Check for duplicate bill
    const existingBill = this.bills.find(b => 
      b.consumerNumber === this.newBill.consumerNumber && 
      b.billingPeriod === this.newBill.billingPeriod
    );
    
    if (existingBill) {
      this.billError = 'A bill for this Consumer Number and Billing Period already exists';
      return false;
    }
    
    return true;
  }
  
  exportBillHistory() {
    // Simple CSV export
    const headers = ['Bill ID', 'Billing Period', 'Bill Date', 'Due Date', 'Amount', 'Late Fee', 'Status', 'Payment Date'];
    const csvContent = [headers.join(',')];
    
    this.customerBills.forEach(bill => {
      const row = [
        bill.billId,
        bill.billingPeriod,
        bill.billDate,
        bill.dueDate,
        bill.amount,
        bill.lateFee || 0,
        bill.status,
        bill.paymentDate || 'N/A'
      ];
      csvContent.push(row.join(','));
    });
    
    const blob = new Blob([csvContent.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bill-history-${this.billHistoryCustomer.consumerNumber}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }
  
  // Complaint Management Methods
  loadAvailableSMEs() {
    this.complaintService.getAvailableSMEs().subscribe({
      next: (smes) => {
        this.availableSMEs = smes;
      },
      error: (error) => {
        console.error('Error loading SMEs:', error);
      }
    });
  }
  
  searchComplaints() {
    this.complaintSearchError = '';
    this.performComplaintSearch();
  }
  
  private performComplaintSearch() {
    let filtered = [...this.complaints];
    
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
    
    if (this.complaintSearchCriteria.status) {
      filtered = filtered.filter(c => c.status === this.complaintSearchCriteria.status);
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
  }
  
  clearComplaintFilters() {
    this.complaintSearchCriteria = {};
    this.complaintSearchError = '';
    this.currentComplaintPage = 1;
    this.selectedComplaint = null;
    this.performComplaintSearch();
  }
  
  viewComplaintDetails(complaint: ComplaintDetails) {
    this.selectedComplaint = complaint;
    this.statusUpdateForm = {
      status: complaint.status,
      notes: '',
      assignedTo: complaint.assignedTo || ''
    };
  }
  
  quickStatusUpdate(complaint: ComplaintDetails) {
    const newStatus = prompt(`Update status for complaint ${complaint.complaintId}:\n\nCurrent: ${complaint.status}\n\nEnter new status (OPEN/IN_PROGRESS/RESOLVED):`, complaint.status);
    
    if (newStatus && ['OPEN', 'IN_PROGRESS', 'RESOLVED'].includes(newStatus.toUpperCase())) {
      const updateRequest: ComplaintUpdateRequest = {
        status: newStatus.toUpperCase(),
        notes: `Status updated to ${newStatus.toUpperCase()} by admin`
      };
      
      this.complaintService.updateComplaintStatus(complaint.complaintId, updateRequest).subscribe({
        next: () => {
          this.snackBar.open(`Complaint ${complaint.complaintId} status updated to ${newStatus.toUpperCase()}`, 'Close', { duration: 3000 });
          // Update local data
          complaint.status = newStatus.toUpperCase();
          complaint.lastUpdated = new Date().toISOString().split('T')[0];
        },
        error: (error) => {
          console.error('Error updating complaint:', error);
          this.snackBar.open('Error updating complaint status', 'Close', { duration: 3000 });
        }
      });
    }
  }
  
  updateComplaintStatus() {
    if (!this.selectedComplaint || !this.statusUpdateForm.status) {
      this.snackBar.open('Please select a status', 'Close', { duration: 3000 });
      return;
    }
    
    const updateRequest: ComplaintUpdateRequest = {
      status: this.statusUpdateForm.status,
      notes: this.statusUpdateForm.notes,
      assignedTo: this.statusUpdateForm.assignedTo
    };
    
    this.complaintService.updateComplaintStatus(this.selectedComplaint.complaintId, updateRequest).subscribe({
      next: () => {
        this.snackBar.open('Complaint status updated successfully', 'Close', { duration: 3000 });
        
        // Update local data
        this.selectedComplaint!.status = this.statusUpdateForm.status;
        this.selectedComplaint!.lastUpdated = new Date().toISOString().split('T')[0];
        this.selectedComplaint!.assignedTo = this.statusUpdateForm.assignedTo;
        this.selectedComplaint!.notes = this.statusUpdateForm.notes;
        
        // Update in filtered list
        const index = this.filteredComplaints.findIndex(c => c.complaintId === this.selectedComplaint!.complaintId);
        if (index !== -1) {
          this.filteredComplaints[index] = { ...this.selectedComplaint! };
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
  
  // Complaint Pagination Methods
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