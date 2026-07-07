import { Component } from '@angular/core';

import { LandingNavbarComponent } from '../components/landing-navbar/landing-navbar.component';
import { HeroSectionComponent } from '../components/hero-section/hero-section.component';
import { CategoriesSectionComponent } from '../components/categories-section/categories-section.component';
import { ReasonsSectionComponent } from '../components/reasons-section/reasons-section.component';
import { PopularCarsSectionComponent } from '../components/popular-cars-section/popular-cars-section.component';
import { HowItWorksSectionComponent } from '../components/how-it-works-section/how-it-works-section.component';
import { PartnerSectionComponent } from '../components/partner-section/partner-section.component';
import { TestimonialsSectionComponent } from '../components/testimonials-section/testimonials-section.component';
import { StatsSectionComponent } from '../components/stats-section/stats-section.component';
import { FaqSectionComponent } from '../components/faq-section/faq-section.component';
import { LandingFooterComponent } from '../components/landing-footer/landing-footer.component';
@Component({
  selector: 'app-landing-page',
  imports: [    
    LandingNavbarComponent,
    HeroSectionComponent,
    CategoriesSectionComponent,
    ReasonsSectionComponent,
    PopularCarsSectionComponent,
    HowItWorksSectionComponent,
    PartnerSectionComponent,
    TestimonialsSectionComponent,
    StatsSectionComponent,
    FaqSectionComponent,
    LandingFooterComponent],
  standalone:true,
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css',
})
export class LandingPageComponent {}
