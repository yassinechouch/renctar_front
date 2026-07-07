import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing-footer',
 imports: [CommonModule, RouterModule],
  templateUrl: './landing-footer.component.html',
  styleUrl: './landing-footer.component.scss',
})
export class LandingFooterComponent {
    socialLinks = [
    { icon: 'fa-facebook-f' },
    { icon: 'fa-instagram' },
    { icon: 'fa-twitter' },
    { icon: 'fa-linkedin-in' }
  ];

  quickLinks = [
    { label: 'Accueil', path: '/', isRouterLink: true },
    { label: 'Connexion', path: '/login', isRouterLink: true },
    { label: 'Inscription', path: '/register', isRouterLink: true },
    { label: 'Devenir partenaire', path: '#partners', isRouterLink: false }
  ];

  contacts = [
    { icon: 'fa-phone', value: '+216 70 123 456' },
    { icon: 'fa-envelope', value: 'contact@carrent.tn' },
    { icon: 'fa-map-marker-alt', value: 'Tunis, Tunisie' }
  ];

  legalLinks = [
    { label: 'CGU', path: '#' },
    { label: 'Confidentialité', path: '#' },
    { label: 'Mentions légales', path: '#' }
  ];
}
