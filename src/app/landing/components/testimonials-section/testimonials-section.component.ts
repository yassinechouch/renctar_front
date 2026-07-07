import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-testimonials-section',
   imports: [CommonModule, RouterModule],
  templateUrl: './testimonials-section.component.html',
  styleUrl: './testimonials-section.component.scss',
})
export class TestimonialsSectionComponent {
  testimonials = [
    {
      name: 'Ahmed Ben Ali',
      role: 'Client régulier',
      text: 'Service impeccable, voitures propres et bien entretenues. Je recommande vivement !',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/1.jpg'
    },
    {
      name: 'Sonia Mejri',
      role: 'Touriste',
      text: 'J\'ai loué une voiture pour mes vacances, tout s\'est passé parfaitement. Merci CarRent !',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/1.jpg'
    },
    {
      name: 'Karim Belhaj',
      role: 'Chef d\'entreprise',
      text: 'La plateforme est très intuitive et le support client est réactif. Je suis conquis.',
      rating: 4,
      image: 'https://randomuser.me/api/portraits/men/2.jpg'
    }
  ];
}
