import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-popular-cars-section',
   imports: [CommonModule, RouterModule],
  templateUrl: './popular-cars-section.component.html',
  styleUrl: './popular-cars-section.component.scss',
})
export class PopularCarsSectionComponent {
 popularCars = [
    { 
      name: 'Mercedes Classe E', 
      price: '250', 
      image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&auto=format',
      fuel: 'Diesel',
      transmission: 'Automatique',
      seats: 5
    },
    { 
      name: 'BMW Série 5', 
      price: '220', 
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&auto=format',
      fuel: 'Essence',
      transmission: 'Automatique',
      seats: 5
    },
    { 
      name: 'Audi Q5', 
      price: '280', 
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format',
      fuel: 'Diesel',
      transmission: 'Automatique',
      seats: 5
    },
    { 
      name: 'Volkswagen Golf', 
      price: '150', 
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&auto=format',
      fuel: 'Essence',
      transmission: 'Manuelle',
      seats: 5
    }
  ];  
}
