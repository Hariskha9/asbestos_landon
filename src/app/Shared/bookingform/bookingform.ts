import { CommonModule } from '@angular/common';
import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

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

  // Inputs & Outputs
  isOpen = input<boolean>(false);
  closeModal = output<void>();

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

  submitBooking(): void {
    // Implement your submission API call here
    this.bookingSent.set(true);
  }

  onClose(): void {
    this.closeModal.emit();
  }
}
