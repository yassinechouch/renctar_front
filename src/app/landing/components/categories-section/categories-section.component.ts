import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-categories-section',
  imports: [CommonModule, RouterModule],
  templateUrl: './categories-section.component.html',
  styleUrl: './categories-section.component.scss',
})
export class CategoriesSectionComponent {
 categories = [
    { 
      name: 'Berline', 
      icon: 'fa-car', 
      count: 120,
      image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=600&auto=format&fit=crop'
    },
    { 
      name: 'SUV', 
      icon: 'fa-car-side', 
      count: 85,
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop'
    },
    { 
      name: 'Luxe', 
      icon: 'fa-crown', 
      count: 45,
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop'
    },
    { 
      name: 'Économique', 
      icon: 'fa-coins', 
      count: 150,
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&auto=format&fit=crop'
    },
    { 
      name: 'Utilitaire', 
      icon: 'fa-truck', 
      count: 60,
      image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&auto=format&fit=crop'
    },

  ];
}
