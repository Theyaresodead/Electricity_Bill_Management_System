import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent) },
  { path: 'feedback', loadComponent: () => import('./components/feedback/feedback.component').then(m => m.FeedbackComponent) },
  { path: 'feedback-list', loadComponent: () => import('./components/feedback/feedback-list.component').then(m => m.FeedbackListComponent) },
  { path: 'login', loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./components/register/register.component').then(m => m.RegisterComponent) },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'bills', 
    loadComponent: () => import('./components/bills/bills.component').then(m => m.BillsComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'payment', 
    loadComponent: () => import('./components/payment/payment.component').then(m => m.PaymentComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'complaints', 
    loadComponent: () => import('./components/complaints/complaints.component').then(m => m.ComplaintsComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'register-complaint', 
    loadComponent: () => import('./components/register-complaint/register-complaint.component').then(m => m.RegisterComplaintComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'admin', 
    loadComponent: () => import('./components/admin/admin.component').then(m => m.AdminComponent),
    canActivate: [AuthGuard]
  },
  { 
    path: 'sme', 
    loadComponent: () => import('./components/sme/sme.component').then(m => m.SmeComponent),
    canActivate: [AuthGuard]
  }
];