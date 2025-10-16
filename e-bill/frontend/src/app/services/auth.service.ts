import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { User, Customer } from '../models/user.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      this.currentUserSubject.next(JSON.parse(user));
    }
  }

  register(customer: Customer): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, customer);
  }

  login(userId: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { userId, password })
      .pipe(
        tap((response: any) => {
          if (response.token) {
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            
            // Store customer data if available in response
            if (response.customer) {
              localStorage.setItem('customerData', JSON.stringify(response.customer));
            }
            
            this.currentUserSubject.next(response.user);
          }
        })
      );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('customerData');
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getCustomerData(): any {
    const customerData = localStorage.getItem('customerData');
    if (customerData) {
      return JSON.parse(customerData);
    }
    
    // If no stored customer data, create from user data
    const user = this.getCurrentUser();
    if (user) {
      return {
        consumerNumber: user.consumerNumber || '1234567890123',
        fullName: user.name,
        email: user.email,
        mobileNumber: '+91-9876543210',
        customerType: 'RESIDENTIAL',
        electricalSection: 'Office',
        address: '123 Main Street, City, State - 123456',
        connectionStatus: 'ACTIVE',
        userId: user.userId
      };
    }
    
    return null;
  }
}