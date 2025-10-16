import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { FeedbackService, Feedback } from '../../services/feedback.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MatCardModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule,
    MatToolbarModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent implements OnInit {
  feedback: Feedback = {
    customerId: '',
    customerName: '',
    consumerNumber: '',
    description: ''
  };

  isSubmitting = false;

  ngOnInit() {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.feedback.customerId = currentUser.userId || '';
      this.feedback.customerName = currentUser.name || '';
      this.feedback.consumerNumber = currentUser.consumerNumber || '';
    }
  }

  constructor(
    private router: Router,
    private feedbackService: FeedbackService,
    private snackBar: MatSnackBar,
    private location: Location,
    private authService: AuthService
  ) {}

  goBack() {
    this.location.back();
  }

  navigateToHome() {
    this.router.navigate(['/']);
  }

  submitFeedback() {
    if (this.isSubmitting) return;
    
    this.isSubmitting = true;
    
    this.feedbackService.submitFeedback(this.feedback)
      .subscribe({
        next: (response) => {
          this.snackBar.open('Feedback submitted successfully!', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.resetForm();
          this.isSubmitting = false;
          this.location.back();
        },
        error: (error) => {
          const errorMessage = error.error?.message || error.message || 'Error submitting feedback. Please try again.';
          this.snackBar.open(errorMessage, 'Close', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
          this.isSubmitting = false;
        }
      });
  }

  resetForm() {
    const currentUser = this.authService.getCurrentUser();
    this.feedback = {
      customerId: currentUser?.userId || '',
      customerName: currentUser?.name || '',
      consumerNumber: currentUser?.consumerNumber || '',
      description: ''
    };
  }
}