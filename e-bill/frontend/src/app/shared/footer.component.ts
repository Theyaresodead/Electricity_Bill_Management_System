import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="gov-footer">
      <div class="gov-footer-content">
        <div class="footer-grid">
          <div class="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#" (click)="$event.preventDefault()">Bill Payment</a></li>
              <li><a href="#" (click)="$event.preventDefault()">New Connection</a></li>
              <li><a href="#" (click)="$event.preventDefault()">Complaint Registration</a></li>
              <li><a href="#" (click)="$event.preventDefault()">Tariff Information</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h3>Customer Services</h3>
            <ul>
              <li><a href="#" (click)="$event.preventDefault()">24x7 Helpline: 1912</a></li>
              <li><a href="#" (click)="$event.preventDefault()">Email: support&#64;seb.gov.in</a></li>
              <li><a href="#" (click)="$event.preventDefault()">SMS: 56060</a></li>
              <li><a href="#" (click)="$event.preventDefault()">WhatsApp: +91-9876543210</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h3>Important Links</h3>
            <ul>
              <li><a href="#" (click)="$event.preventDefault()">RTI Information</a></li>
              <li><a href="#" (click)="$event.preventDefault()">Tenders</a></li>
              <li><a href="#" (click)="$event.preventDefault()">Careers</a></li>
              <li><a href="#" (click)="$event.preventDefault()">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div class="footer-section">
            <h3>Office Address</h3>
            <ul>
              <li>State Electricity Board</li>
              <li>Vidyut Bhawan, Sector 14</li>
              <li>New Delhi - 110001</li>
              <li>Phone: +91-11-23456789</li>
            </ul>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; 2025 State Electricity Board, Government of India. All rights reserved.</p>
          <p>Best viewed in Chrome, Firefox, Safari and Internet Explorer 10+</p>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}