import { Component, signal } from '@angular/core';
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

  enquiry = { name: '', phone: '', email: '', address: '', postcode: '', propertyType: '', date: '', time: '', samples: '', message: '', consent: false };
  booking = { name: '', phone: '', email: '', address: '', postcode: '', propertyType: '', size: '', rooms: '', samples: '', date: '', time: '', parking: '', congestion: '', message: '' };

  submitEnquiry() { this.enquirySent.set(true); }
  submitBooking() { this.bookingSent.set(true); }
}
