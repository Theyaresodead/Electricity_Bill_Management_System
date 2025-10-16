import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import { HeaderComponent } from '../../shared/header.component';
import { FooterComponent } from '../../shared/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatSnackBarModule, HeaderComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  constructor(private router: Router, private authService: AuthService, private snackBar: MatSnackBar) {}

  ngOnInit() {
    this.authService.logout();
  }

  navigateToLogin() {
    try {
      this.router.navigate(['/login']);
    } catch (error) {
      this.snackBar.open('Navigation error. Please try again.', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
    }
  }

  navigateToRegister() {
    try {
      this.router.navigate(['/register']);
    } catch (error) {
      this.snackBar.open('Navigation error. Please try again.', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
    }
  }

  navigateToFeedback() {
    try {
      if (this.authService.isLoggedIn()) {
        this.router.navigate(['/feedback']);
      } else {
        this.router.navigate(['/login']);
      }
    } catch (error) {
      this.snackBar.open('Navigation error. Please try again.', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
    }
  }

  navigateToFeedbackList() {
    try {
      this.router.navigate(['/feedback-list']);
    } catch (error) {
      this.snackBar.open('Navigation error. Please try again.', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
    }
  }
}