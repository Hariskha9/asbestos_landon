import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

const WHATSAPP_URL =
  'https://wa.me/447498043736?text=Hello%2C%20I%20would%20like%20to%20book%20an%20asbestos%20survey%20in%20London.%20Please%20can%20you%20provide%20availability%3F';


@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
    whatsappUrl = WHATSAPP_URL;
  activeTab = signal<'enquiry' | 'booking'>('enquiry');
  enquirySent = signal(false);
  bookingSent = signal(false);
 private http = inject(HttpClient);
  private apiUrl = 'http://127.0.0.1:8000/api/send-email'; // Your Laravel endpoint

isSubmitting = signal<boolean>(false);
errorMessage = signal<string | null>(null);


  enquiry = { name: '', phone: '', email: '', address: '', postcode: '', propertyType: '', date: '', time: '', samples: '', message: '', consent: false };
  booking = { name: '', phone: '', email: '', address: '', postcode: '', propertyType: '', size: '', rooms: '', samples: '', date: '', time: '', parking: '', congestion: '', message: '' };

  submitEnquiry() { 
    if (this.isSubmitting()) return;

    this.isSubmitting.set(true);
    this.errorMessage.set(null);

    // Payload for Laravel API
    const payload = {
      recipient: this.enquiry.email,
      subject: `New Survey Enquiry - ${this.enquiry.name}`,
      message: `
        Name: ${this.enquiry.name}
        Phone: ${this.enquiry.phone}
        Email: ${this.enquiry.email}
        Address: ${this.enquiry.address}, ${this.enquiry.postcode}
        Property Type: ${this.enquiry.propertyType}
        Date: ${this.enquiry.date}
        Time: ${this.enquiry.time}
        Samples: ${this.enquiry.samples}
        Consent Given: ${this.enquiry.consent ? 'Yes' : 'No'}
        Message: ${this.enquiry.message}
      `
    };

    this.http.post(this.apiUrl, payload).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.enquirySent.set(true);
      },
      error: (err) => {
        this.isSubmitting.set(false);
        this.errorMessage.set('Failed to submit enquiry. Please try again.');
        console.error('Submission error:', err);
      }
    });
    
    
    }
   submitBooking(): void {
   this.isSubmitting.set(true);
    this.errorMessage.set(null);

    // 1. Format details for Admin email body
const adminDetails = `
  <strong>BOOKING REQUEST DETAILS</strong><br>
  <strong>Name:</strong> ${this.booking.name}<br>
  <strong>Phone:</strong> ${this.booking.phone}<br>
  <strong>Email:</strong> ${this.booking.email}<br>
  <strong>Address:</strong> ${this.booking.address}, ${this.booking.postcode}<br>
  <strong>Property Type:</strong> ${this.booking.propertyType}<br>
  <strong>Size:</strong> ${this.booking.size}<br>
  <strong>Rooms:</strong> ${this.booking.rooms}<br>
  <strong>Samples Needed:</strong> ${this.booking.samples}<br>
  <strong>Preferred Date:</strong> ${this.booking.date}<br>
  <strong>Preferred Time:</strong> ${this.booking.time}<br>
  <strong>Parking Available:</strong> ${this.booking.parking}<br>
  <strong>Congestion Zone:</strong> ${this.booking.congestion}<br>
  <strong>Message:</strong> ${this.booking.message}
`;

    // Send payload to backend
    this.http.post(this.apiUrl, {
      recipient: this.booking.email, // Customer email
      subject: `New Booking Request from ${this.booking.name}`,
      message: adminDetails,
      action_url: '',
      action_text: ''
    }).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.bookingSent.set(true);
      },
      error: (err) => {
        this.isSubmitting.set(false);
        this.errorMessage.set('Failed to submit booking. Please try again later.');
        console.error('Booking submission error:', err);
      }
    });
  }
}
