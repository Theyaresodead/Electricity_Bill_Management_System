import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Bill, Payment, Complaint } from '../models/user.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiUrl = `${environment.apiUrl}/customer`;

  constructor(private http: HttpClient) {}

  getProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}/profile`);
  }

  getBills(): Observable<Bill[]> {
    return this.http.get<Bill[]>(`${this.apiUrl}/bills`);
  }

  getUnpaidBills(): Observable<Bill[]> {
    return this.http.get<Bill[]>(`${this.apiUrl}/bills/unpaid`);
  }

  getBillHistory(startDate?: string, endDate?: string): Observable<Bill[]> {
    let params = '';
    if (startDate) params += `startDate=${startDate}&`;
    if (endDate) params += `endDate=${endDate}&`;
    return this.http.get<Bill[]>(`${this.apiUrl}/bills/history?${params}`);
  }

  processPayment(payment: Payment): Observable<any> {
    return this.http.post(`${this.apiUrl}/payment`, payment);
  }

  registerComplaint(complaint: Complaint): Observable<any> {
    return this.http.post(`${this.apiUrl}/complaints`, complaint);
  }

  getComplaintStatus(complaintId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/complaints/${complaintId}`);
  }

  getComplaintHistory(): Observable<Complaint[]> {
    return this.http.get<Complaint[]>(`${this.apiUrl}/complaints`);
  }
}