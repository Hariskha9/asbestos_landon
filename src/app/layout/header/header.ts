import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostListener, Input, Output, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Bookingform } from "../../Shared/bookingform/bookingform";

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, Bookingform],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
@Input() currentPage: string = 'Home';
  @Output() pageChange = new EventEmitter<string>();

  isBookingModalOpen = signal<boolean>(false);

  scrolled = signal(false);
  menuOpen = signal(false);

  nav: string[] = ['Home', 'Services', 'Contact Us'];
  whatsappUrl: string =
    'https://wa.me/447498043736?text=Hello%2C%20I%20would%20like%20to%20book%20an%20asbestos%20survey%20in%20London.%20Please%20can%20you%20provide%20availability%3F';

  @HostListener('window:scroll')
  onWindowScroll() {
    this.scrolled.set(window.scrollY > 20);
  }

  handleNav(page: string) {
    this.pageChange.emit(page);
    this.menuOpen.set(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleMenu() {
    this.menuOpen.update((value) => !value);
  }
}
