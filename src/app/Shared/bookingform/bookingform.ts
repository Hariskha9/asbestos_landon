import { CommonModule } from '@angular/common';
import { Component, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Emailapi } from '../../services/emailapi/emailapi';
import { HttpClient } from '@angular/common/http';

export interface BookingForm {
  name: string;
  phone: string;
  email: string;
  address: string;
  postcode: string;
  propertyType: string;
  size: string;
  rooms: string;
  samples: string;
  date: string;
  time: string;
  parking: string;
  congestion: string;
  message: string;
}

@Component({
  selector: 'app-bookingform',
  imports: [CommonModule, FormsModule],
  templateUrl: './bookingform.html',
  styleUrl: './bookingform.css',
})
export class Bookingform {

  private http = inject(HttpClient);
  private apiUrl = 'http://127.0.0.1:8000/api/send-email'; // Your Laravel endpoint

  // Inputs & Outputs
  isOpen = input<boolean>(false);
  closeModal = output<void>();
  isSubmitting = signal<boolean>(false);
errorMessage = signal<string | null>(null);
  // State
  bookingSent = signal<boolean>(false);
  booking: BookingForm = {
    name: '',
    phone: '',
    email: '',
    address: '',
    postcode: '',
    propertyType: '',
    size: '',
    rooms: '',
    samples: '',
    date: '',
    time: '',
    parking: '',
    congestion: '',
    message: ''
  };

  constructor(private emailapi:Emailapi){}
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

  onClose(): void {
    this.closeModal.emit();
  }
}
