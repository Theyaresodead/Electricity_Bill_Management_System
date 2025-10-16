import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth.service';
import { Customer } from '../../models/user.model';
import { HeaderComponent } from '../../shared/header.component';
import { FooterComponent } from '../../shared/footer.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatButtonModule,
    MatSnackBarModule,
    MatIconModule,
    HeaderComponent,
    FooterComponent
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  customer: Customer = {
    consumerNumber: '',
    fullName: '',
    address: '',
    email: '',
    mobileNumber: '',
    customerType: '',
    electricalSection: '',
    userId: '',
    password: '',
    confirmPassword: ''
  };

  // Validation error messages
  consumerNumberError = '';
  nameError = '';
  addressError = '';
  emailError = '';
  mobileError = '';
  userIdError = '';
  passwordError = '';
  confirmPasswordError = '';
  
  // Validation flags
  isSubmitting = false;
  
  // Mock existing data for uniqueness validation
  existingUserIds = ['admin', 'user123', 'customer1'];
  existingEmails = ['admin@seb.gov.in', 'test@example.com'];
  existingConsumerNumbers = ['1111111111111', '2222222222222'];

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  validateConsumerNumber(event: any) {
    const value = event.target.value;
    
    // Only allow numbers
    if (!/^[0-9]*$/.test(value)) {
      this.consumerNumberError = 'Please enter a valid Consumer Number.';
      event.target.value = value.replace(/[^0-9]/g, '');
      this.customer.consumerNumber = event.target.value;
      return;
    }
    
    // Length validation
    if (value.length > 13) {
      this.consumerNumberError = 'Consumer number cannot exceed 13 digits';
      event.target.value = value.substring(0, 13);
      this.customer.consumerNumber = event.target.value;
      return;
    }
    
    if (value.length > 0 && value.length < 13) {
      this.consumerNumberError = 'Consumer number must be exactly 13 digits';
      return;
    }
    
    // Uniqueness validation
    if (value.length === 13 && this.existingConsumerNumbers.includes(value)) {
      this.consumerNumberError = 'Consumer Number already exists. Please use a different number.';
      return;
    }
    
    this.consumerNumberError = '';
  }

  validateName(event: any) {
    const value = event.target.value;
    
    // Only allow letters and spaces
    if (!/^[a-zA-Z\s]*$/.test(value)) {
      this.nameError = 'Name must contain only letters and spaces';
      event.target.value = value.replace(/[^a-zA-Z\s]/g, '');
      this.customer.fullName = event.target.value;
      return;
    }
    
    // Length validation
    if (value.length > 50) {
      this.nameError = 'Name cannot exceed 50 characters';
      event.target.value = value.substring(0, 50);
      this.customer.fullName = event.target.value;
      return;
    }
    
    // Required validation
    if (value.trim().length === 0) {
      this.nameError = 'Full Name is required';
      return;
    }
    
    this.nameError = '';
  }

  validateMobile(event: any) {
    const value = event.target.value;
    
    // Only allow numbers
    if (!/^[0-9]*$/.test(value)) {
      this.mobileError = 'Mobile number is invalid.';
      event.target.value = value.replace(/[^0-9]/g, '');
      this.customer.mobileNumber = event.target.value;
      return;
    }
    
    // Length validation
    if (value.length > 10) {
      this.mobileError = 'Mobile number cannot exceed 10 digits';
      event.target.value = value.substring(0, 10);
      this.customer.mobileNumber = event.target.value;
      return;
    }
    
    if (value.length > 0 && value.length < 10) {
      this.mobileError = 'Mobile number is invalid.';
      return;
    }
    
    this.mobileError = '';
  }

  validateAddress() {
    const value = this.customer.address.trim();
    
    if (value.length === 0) {
      this.addressError = 'Address is required';
      return;
    }
    
    if (value.length < 10) {
      this.addressError = 'Address must be at least 10 characters long';
      return;
    }
    
    this.addressError = '';
  }

  validateEmail() {
    const value = this.customer.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (value.length === 0) {
      this.emailError = 'Email is required';
      return;
    }
    
    if (!emailRegex.test(value)) {
      this.emailError = 'Incorrect email format.';
      return;
    }
    
    // Uniqueness validation
    if (this.existingEmails.includes(value.toLowerCase())) {
      this.emailError = 'Email already exists. Please use a different email.';
      return;
    }
    
    this.emailError = '';
  }

  validateUserId() {
    const value = this.customer.userId.trim();
    
    if (value.length === 0) {
      this.userIdError = 'User ID is required';
      return;
    }
    
    if (value.length < 5) {
      this.userIdError = 'User ID must be at least 5 characters long';
      return;
    }
    
    if (value.length > 20) {
      this.userIdError = 'User ID cannot exceed 20 characters';
      return;
    }
    
    // Uniqueness validation
    if (this.existingUserIds.includes(value.toLowerCase())) {
      this.userIdError = 'User ID already exists. Please choose a different User ID.';
      return;
    }
    
    this.userIdError = '';
  }

  validatePassword() {
    const value = this.customer.password || '';
    
    if (value.length === 0) {
      this.passwordError = 'Password is required';
      return;
    }
    
    if (value.length < 8) {
      this.passwordError = 'Password must be at least 8 characters long';
      return;
    }
    
    // Check complexity requirements
    const hasUppercase = /[A-Z]/.test(value);
    const hasLowercase = /[a-z]/.test(value);
    const hasNumber = /\d/.test(value);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(value);
    
    if (!hasUppercase || !hasLowercase || !hasNumber || !hasSpecialChar) {
      this.passwordError = 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character';
      return;
    }
    
    this.passwordError = '';
    this.validateConfirmPassword(); // Re-validate confirm password when password changes
  }

  validateConfirmPassword() {
    const password = this.customer.password || '';
    const confirmPassword = this.customer.confirmPassword || '';
    
    if (confirmPassword.length === 0) {
      this.confirmPasswordError = 'Confirm Password is required';
      return;
    }
    
    if (password !== confirmPassword) {
      this.confirmPasswordError = 'Passwords do not match.';
      return;
    }
    
    this.confirmPasswordError = '';
  }

  validateAllFields(): boolean {
    this.validateConsumerNumber({ target: { value: this.customer.consumerNumber } });
    this.validateName({ target: { value: this.customer.fullName } });
    this.validateAddress();
    this.validateEmail();
    this.validateMobile({ target: { value: this.customer.mobileNumber } });
    this.validateUserId();
    this.validatePassword();
    this.validateConfirmPassword();
    
    return !this.consumerNumberError && !this.nameError && !this.addressError && 
           !this.emailError && !this.mobileError && !this.userIdError && 
           !this.passwordError && !this.confirmPasswordError &&
           !!this.customer.customerType && !!this.customer.electricalSection;
  }

  onRegister() {
    // Validate all fields
    if (!this.validateAllFields()) {
      this.snackBar.open('Please fix all validation errors before submitting.', 'Close', {
        duration: 4000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    this.isSubmitting = true;
    
    // Actual API call
    this.authService.register(this.customer).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.showRegistrationConfirmation(response);
      },
      error: (error) => {
        this.isSubmitting = false;
        const errorMessage = error.error?.message || error.error?.error || error.message || 'Registration failed. Please try again.';
        this.snackBar.open(errorMessage, 'Close', { 
          duration: 5000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  // Simple password encryption simulation (in real app, this should be done on backend)
  encryptPassword(password: string): string {
    // This is just a simulation - real encryption should be done on the backend
    return btoa(password); // Base64 encoding for demo purposes
  }

  showRegistrationConfirmation(response: any) {
    this.snackBar.open('✅ Registration Successful! Please check the confirmation details.', 'Close', { 
      duration: 3000,
      panelClass: ['success-snackbar']
    });
    
    // Show beautiful confirmation modal
    this.showConfirmationModal(response);
    
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 5000);
  }

  showConfirmationModal(response: any) {
    const confirmationHtml = `
      <div style="
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        color: white;
        padding: 2.5rem;
        border-radius: 20px;
        text-align: center;
        font-family: 'Segoe UI', sans-serif;
        box-shadow: 0 15px 35px rgba(16, 185, 129, 0.3);
        max-width: 500px;
        margin: 0 auto;
        position: relative;
        overflow: hidden;
      ">
        <div style="
          position: absolute;
          top: -50px;
          right: -50px;
          width: 100px;
          height: 100px;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
        "></div>
        <div style="
          position: absolute;
          bottom: -30px;
          left: -30px;
          width: 60px;
          height: 60px;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
        "></div>
        
        <div style="font-size: 4rem; margin-bottom: 1rem; animation: bounce 1s ease-in-out;">🎉</div>
        <h2 style="margin: 0 0 0.5rem 0; font-size: 1.8rem; font-weight: 700;">Registration Successful!</h2>
        <p style="margin: 0 0 2rem 0; opacity: 0.9; font-size: 1rem;">Welcome to State Electricity Board</p>
        
        <div style="
          background: rgba(255,255,255,0.15);
          padding: 1.5rem;
          border-radius: 15px;
          margin: 1.5rem 0;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.2);
        ">
          <div style="display: flex; justify-content: space-between; align-items: center; margin: 0.75rem 0; padding: 0.5rem 0; border-bottom: 1px solid rgba(255,255,255,0.2);">
            <span style="font-weight: 600; opacity: 0.9;">Customer ID:</span>
            <span style="font-weight: 700; font-size: 1.1rem;">${response.customerId}</span>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin: 0.75rem 0; padding: 0.5rem 0; border-bottom: 1px solid rgba(255,255,255,0.2);">
            <span style="font-weight: 600; opacity: 0.9;">Customer Name:</span>
            <span style="font-weight: 700;">${response.customerName}</span>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin: 0.75rem 0; padding: 0.5rem 0; border-bottom: 1px solid rgba(255,255,255,0.2);">
            <span style="font-weight: 600; opacity: 0.9;">Email:</span>
            <span style="font-weight: 700;">${response.email}</span>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin: 0.75rem 0; padding: 0.5rem 0;">
            <span style="font-weight: 600; opacity: 0.9;">Consumer Number:</span>
            <span style="font-weight: 700;">${response.consumerNumber}</span>
          </div>
        </div>
        
        <div style="
          background: rgba(255,255,255,0.1);
          padding: 1rem;
          border-radius: 10px;
          margin: 1.5rem 0;
          border-left: 4px solid rgba(255,255,255,0.5);
        ">
          <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">
            📧 A confirmation email has been sent to your registered email address.
          </p>
        </div>
        
        <p style="margin: 1.5rem 0 0 0; opacity: 0.8; font-size: 0.9rem;">
          Redirecting to login page in 5 seconds...
        </p>
      </div>
      
      <style>
        @keyframes bounce {
          0%, 20%, 60%, 100% { transform: translateY(0); }
          40% { transform: translateY(-20px); }
          80% { transform: translateY(-10px); }
        }
      </style>
    `;
    
    // Create and show modal
    const modal = document.createElement('div');
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      backdrop-filter: blur(5px);
    `;
    modal.innerHTML = confirmationHtml;
    document.body.appendChild(modal);
    
    // Auto close after 5 seconds
    setTimeout(() => {
      if (document.body.contains(modal)) {
        document.body.removeChild(modal);
      }
    }, 5000);
    
    // Close on click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });
  }
}