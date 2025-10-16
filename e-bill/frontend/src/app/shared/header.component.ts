import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatMenuModule, MatDividerModule],
  template: `
    <header class="gov-header">
      <div class="gov-header-content">
        <div class="gov-logo">⚡</div>
        <div class="gov-title">
          <h1>State Electricity Board</h1>
          <p>Government of India | Ministry of Power</p>
        </div>
        <div class="header-actions" *ngIf="showUserMenu">
          <button mat-button [matMenuTriggerFor]="userMenu" class="user-menu-btn">
            <mat-icon>account_circle</mat-icon>
            <span>{{currentUser?.name || 'User'}}</span>
            <mat-icon>keyboard_arrow_down</mat-icon>
          </button>
          <mat-menu #userMenu="matMenu">
            <button mat-menu-item (click)="goToDashboard()" *ngIf="currentUser?.role !== 'ADMIN' && currentUser?.role !== 'SME'">
              <mat-icon>dashboard</mat-icon>
              <span>Dashboard</span>
            </button>
            <button mat-menu-item (click)="goToAdmin()" *ngIf="currentUser?.role === 'ADMIN'">
              <mat-icon>admin_panel_settings</mat-icon>
              <span>Admin Panel</span>
            </button>
            <button mat-menu-item (click)="goToSME()" *ngIf="currentUser?.role === 'SME'">
              <mat-icon>support_agent</mat-icon>
              <span>SME Panel</span>
            </button>
            <mat-divider></mat-divider>
            <button mat-menu-item (click)="logout()">
              <mat-icon>logout</mat-icon>
              <span>Logout</span>
            </button>
          </mat-menu>
        </div>
        <div class="header-actions" *ngIf="!showUserMenu">
          <button mat-button class="nav-btn" (click)="goToLogin()">
            <mat-icon>login</mat-icon>
            Login
          </button>
          <button mat-button class="nav-btn" (click)="goToRegister()">
            <mat-icon>person_add</mat-icon>
            Register
          </button>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    
    .user-menu-btn {
      background: rgba(255, 255, 255, 0.1);
      color: white;
      border-radius: 8px;
      padding: 0.5rem 1rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .user-menu-btn:hover {
      background: rgba(255, 255, 255, 0.2);
    }
    
    .nav-btn {
      color: white;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      transition: background-color 0.3s;
    }
    
    .nav-btn:hover {
      background: rgba(255, 255, 255, 0.1);
    }
    
    @media (max-width: 768px) {
      .gov-title h1 {
        font-size: 1.2rem;
      }
      
      .gov-title p {
        font-size: 0.8rem;
      }
      
      .nav-btn span {
        display: none;
      }
    }
  `]
})
export class HeaderComponent {
  @Input() showUserMenu = false;
  currentUser: any;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }

  goToAdmin() {
    this.router.navigate(['/admin']);
  }

  goToSME() {
    this.router.navigate(['/sme']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}