import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface FeatureCard {
  title: string;
  description: string;
  icon: 'cube' | 'check' | 'grid' | 'target' | 'user' | 'phone';
}


interface Step {
  label: string;
}

interface StatCard {
  value: string;
  label: string;
  isCheckmark?: boolean;
}

interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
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



steps: Step[] = [
    { label: 'Survey' },
    { label: 'Sample' },
    { label: 'Lab Analysis' },
    { label: 'Results' }
  ];

  stats: StatCard[] = [
    { value: '33+', label: 'All London Boroughs' },
    { value: '✓', label: 'M25 Coverage', isCheckmark: true },
    { value: '£239.99', label: 'Starting Price' },
    { value: '✓', label: 'UKAS Lab Analysis', isCheckmark: true }
  ];


  steps2: ProcessStep[] = [
    {
      stepNumber: '01',
      title: 'Book',
      description: 'Book your asbestos survey online, by phone or WhatsApp. We confirm your appointment quickly.'
    },
    {
      stepNumber: '02',
      title: 'Survey',
      description: 'We attend the property and carry out the required asbestos survey and sampling.'
    },
    {
      stepNumber: '03',
      title: 'Lab Analysis',
      description: 'Where samples are taken, they are submitted to a UKAS-accredited laboratory for analysis.'
    },
    {
      stepNumber: '04',
      title: 'Results',
      description: 'You receive the relevant survey information and laboratory results where applicable.'
    }
  ];



  tags: string[] = [
    'All London Boroughs',
    'City of London',
    'M25 Corridor',
    'Residential',
    'Commercial'
  ];

  boroughs: string[] = [
    'Barking & Dagenham', 'Hackney', 'Lewisham',
    'Barnet', 'Hammersmith & Fulham', 'Merton',
    'Bexley', 'Haringey', 'Newham',
    'Brent', 'Harrow', 'Redbridge',
    'Bromley', 'Havering', 'Richmond upon Thames',
    'Camden', 'Hillingdon', 'Southwark',
    'City of London', 'Hounslow', 'Sutton',
    'Croydon', 'Islington', 'Tower Hamlets',
    'Ealing', 'Kensington & Chelsea', 'Waltham Forest',
    'Enfield', 'Kingston upon Thames', 'Wandsworth',
    'Greenwich', 'Lambeth', 'Westminster'
  ];


  clients: string[] = [
    'Homeowners',
    'Landlords',
    'Property Owners',
    'Property Managers',
    'Letting Agents',
    'Builders',
    'Contractors',
    'Developers',
    'Commercial Property Owners',
    'Businesses'
  ];
}
