import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-hero-section',
  imports: [CommonModule, RouterModule],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
})
export class HeroSectionComponent {
 locations = ['Tunis', 'Sfax', 'Sousse', 'Hammamet', 'Monastir', 'Djerba', 'Nabeul', 'Bizerte'];
  
  today = new Date().toISOString().split('T')[0];
  tomorrow = new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0];
  
  floatingCars = [1, 2, 3, 4, 5];
}
