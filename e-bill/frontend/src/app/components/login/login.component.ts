import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth.service';
import { HeaderComponent } from '../../shared/header.component';
import { FooterComponent } from '../../shared/footer.component';

@Component({
  selector: 'app-login',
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
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  userId = '';
  password = '';
  hidePassword = true;
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  onLogin() {
    if (!this.userId.trim() || !this.password.trim()) {
      this.snackBar.open('Please enter both User ID and Password', 'Close', { 
        duration: 4000,
        panelClass: ['warning-snackbar']
      });
      return;
    }

    this.isLoading = true;
    
    this.authService.login(this.userId, this.password).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.snackBar.open('✅ Login successful! Welcome back.', 'Close', { 
          duration: 3000,
          panelClass: ['success-snackbar']
        });
        
        // Redirect based on user role
        if (response.user?.role === 'ADMIN') {
          this.router.navigate(['/admin']);
        } else if (response.user?.role === 'SME') {
          this.router.navigate(['/sme']);
        } else {
          this.router.navigate(['/dashboard']);
        }
      },
      error: (error) => {
        this.isLoading = false;
        const errorMessage = error.error?.message || error.error?.error || error.message || 'Login failed. Please check your credentials.';
        
        if (error.status === 401 || errorMessage.toLowerCase().includes('credential') || errorMessage.toLowerCase().includes('invalid')) {
          this.snackBar.open('❌ Invalid credentials. Please check your User ID and password.', 'Close', { 
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        } else {
          this.snackBar.open(`❌ ${errorMessage}`, 'Close', { 
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      }
    });
  }
}