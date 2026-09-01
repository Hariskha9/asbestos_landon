import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

const WHATSAPP_URL =
  'https://wa.me/447498043736?text=Hello%2C%20I%20would%20like%20to%20book%20an%20asbestos%20survey%20in%20London.%20Please%20can%20you%20provide%20availability%3F';


  interface FeatureCard {
  title: string;
  description: string;
  icon: 'cube' | 'check' | 'grid' | 'target' | 'user' | 'phone';
}
const BOROUGHS = [
  'Barking & Dagenham','Barnet','Bexley','Brent','Bromley','Camden',
  'City of London','Croydon','Ealing','Enfield','Greenwich','Hackney',
  'Hammersmith & Fulham','Haringey','Harrow','Havering','Hillingdon',
  'Hounslow','Islington','Kensington & Chelsea','Kingston upon Thames',
  'Lambeth','Lewisham','Merton','Newham','Redbridge',
  'Richmond upon Thames','Southwark','Sutton','Tower Hamlets',
  'Waltham Forest','Wandsworth','Westminster',
];

const PRICING = [
  { samples: 1, price: '£239.99', featured: false },
  { samples: 2, price: '£279.99', featured: false },
  { samples: 3, price: '£299.99', featured: true },
  { samples: 4, price: '£339.99', featured: false },
  { samples: 5, price: '£379.99', featured: false },
  { samples: 6, price: '£405.99', featured: false },
];

const FAQS = [
  { q: 'How much does an asbestos survey cost in London?', a: 'Our asbestos survey prices start from £239.99, depending on the number of samples required. A £5 parking charge applies where no suitable parking is available, and an £18 congestion charge applies to properties within the Congestion Charge Zone.' },
  { q: 'Do you cover all London boroughs?', a: 'Yes. We cover all London boroughs, the City of London and properties within and around the M25.' },
  { q: 'Do you provide asbestos removal?', a: 'No. Asbestos London Services focuses specifically on asbestos surveying and sampling. We do not provide asbestos removal, disposal, or remediation services.' },
  { q: 'Where are the samples tested?', a: 'Where samples are collected from the property, they are submitted to a UKAS-accredited laboratory for analysis.' },
  { q: 'Can I book through WhatsApp?', a: 'Yes. You can contact Asbestos London Services directly through WhatsApp on +44 7498 043736.' },
  { q: 'What are your opening hours?', a: 'Monday to Saturday: 9:00 AM–6:00 PM. Sunday: Closed.' },
];

const WHO_WE_WORK_WITH = [
  'Homeowners','Landlords','Property Owners','Property Managers',
  'Letting Agents','Builders','Contractors','Developers',
  'Commercial Property Owners','Businesses',
];

const WHY_CARDS = [
  {
    title: 'UKAS Laboratory Testing',
    body: 'All physical samples collected during our property surveys are analyzed by independent, UKAS-accredited testing laboratories.',
    iconSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3v2m6-2v2M9 19h6m-6-4h6M5 7h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2z"/></svg>`
  },
  {
    title: 'Qualified Surveyors',
    body: 'Surveys are conducted by experienced, P402-qualified surveyors operating in accordance with HSG248 Ed2 standards.',
    iconSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
  },
  {
    title: 'Transparent Pricing',
    body: 'Fixed-rate, sample-based pricing structures with no unexpected fee add-ons or hidden report charges.',
    iconSvg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1v22m5-18H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>`
  }
];

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  whatsappUrl = WHATSAPP_URL;
  boroughs = BOROUGHS;
  pricing = PRICING;
  faqs = FAQS;
  whoWeWorkWith = WHO_WE_WORK_WITH;
  whyCards = WHY_CARDS;
  openFaq = signal<number | null>(null);

  processSteps = ['Survey', 'Sample', 'Lab Analysis', 'Results'];
  coverageTags = ['All London Boroughs', 'City of London', 'M25 Corridor', 'Residential', 'Commercial'];
  stats = [
    { label: 'All London Boroughs', val: '33+' },
    { label: 'M25 Coverage', val: '✓' },
    { label: 'Starting Price', val: '£239.99' },
    { label: 'UKAS Lab Analysis', val: '✓' },
  ];
  
  howItWorks = [
    { num: '01', title: 'Book', body: 'Book your asbestos survey online, by phone or WhatsApp. We confirm your appointment quickly.' },
    { num: '02', title: 'Survey', body: 'Our qualified surveyor conducts a thorough inspection of your site or home.' },
    { num: '03', title: 'Lab Analysis', body: 'Physical samples are safely collected and delivered to an accredited UKAS laboratory.' },
    { num: '04', title: 'Report', body: 'Receive a complete asbestos inspection report clearly detailing all findings.' },
  ];

  toggleFaq(index: number): void {
    this.openFaq.set(this.openFaq() === index ? null : index);
  }


  features: FeatureCard[] = [
    {
      title: 'London-Wide Coverage',
      description: 'We cover asbestos surveys across all London boroughs, the City of London and properties within and around the M25.',
      icon: 'cube'
    },
    {
      title: 'Qualified Surveyor',
      description: 'P402.V1 — Surveying and Sampling Strategies for Asbestos in Buildings (HSG248 Ed2). Surveys carried out by a suitably qualified surveyor.',
      icon: 'check'
    },
    {
      title: 'UKAS Laboratory Analysis',
      description: 'Where samples are required, they are collected from the property and submitted to a UKAS-accredited laboratory for analysis.',
      icon: 'grid'
    },
    {
      title: 'Clear Pricing',
      description: 'Straightforward pricing starting from £239.99.',
      icon: 'target'
    },
    {
      title: 'Specialist Service',
      description: 'We focus specifically on asbestos surveying and sampling.',
      icon: 'user'
    },
    {
      title: 'Easy to Book',
      description: 'Book by phone, WhatsApp or online form.',
      icon: 'phone'
    }
  ];
}
