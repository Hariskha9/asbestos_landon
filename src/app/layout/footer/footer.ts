import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  whatsappUrl = 'https://wa.me/447498043736?text=Hello%2C%20I%20would%20like%20to%20book%20an%20asbestos%20survey%20in%20London.%20Please%20can%20you%20provide%20availability%3F';
  year = new Date().getFullYear();
}
