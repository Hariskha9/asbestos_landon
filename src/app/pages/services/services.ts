import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

const WHATSAPP_URL =
  'https://wa.me/447498043736?text=Hello%2C%20I%20would%20like%20to%20book%20an%20asbestos%20survey%20in%20London.%20Please%20can%20you%20provide%20availability%3F';

const PRICING = [
  { samples: 1, price: '£239.99', featured: false },
  { samples: 2, price: '£279.99', featured: false },
  { samples: 3, price: '£299.99', featured: true },
  { samples: 4, price: '£339.99', featured: false },
  { samples: 5, price: '£379.99', featured: false },
  { samples: 6, price: '£405.99', featured: false },
];

const BOROUGHS = [
  'Barking & Dagenham','Barnet','Bexley','Brent','Bromley','Camden',
  'City of London','Croydon','Ealing','Enfield','Greenwich','Hackney',
  'Hammersmith & Fulham','Haringey','Harrow','Havering','Hillingdon',
  'Hounslow','Islington','Kensington & Chelsea','Kingston upon Thames',
  'Lambeth','Lewisham','Merton','Newham','Redbridge',
  'Richmond upon Thames','Southwark','Sutton','Tower Hamlets',
  'Waltham Forest','Wandsworth','Westminster',
];

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
   whatsappUrl = WHATSAPP_URL;
  pricing = PRICING;
  boroughs = BOROUGHS;

  services = [
    {
      num: '01', title: 'Asbestos Surveying',
      iconSvg: '<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M16 4L4 10v12l12 6 12-6V10L16 4z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M16 28V16M4 10l12 6 12-6" stroke="currentColor" stroke-width="1.5"/><circle cx="16" cy="16" r="3" fill="currentColor" opacity="0.4"/></svg>',
      body: "We inspect the property and assess materials that may contain asbestos, following an appropriate survey approach for the property and the client's requirements.",
      points: ['Property inspection', 'Asbestos material identification', 'Appropriate survey approach', 'Professional assessment'],
    },
    {
      num: '02', title: 'Asbestos Sampling',
      iconSvg: '<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M12 4h8v20l-4 4-4-4V4z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M16 12v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="16" cy="10" r="2" fill="currentColor" opacity="0.4"/></svg>',
      body: 'Where sampling is required, representative samples are carefully collected from the property. Samples are then submitted to a UKAS-accredited laboratory for analysis.',
      points: ['Representative sample collection', 'UKAS-accredited laboratory submission', 'Professional handling', 'Accurate analysis'],
    },
    {
      num: '03', title: 'Survey Information & Results',
      iconSvg: '<svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M6 4h20v24H6z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M11 12h10M11 17h10M11 22h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
      body: 'Following the survey and laboratory analysis where applicable, we provide the relevant survey information and laboratory results. Clear, professional documentation.',
      points: ['Survey information provided', 'Laboratory results where applicable', 'Clear documentation', 'Professional reporting'],
    },
  ];
}
