import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-how-it-works-section',
   imports: [CommonModule, RouterModule],
  templateUrl: './how-it-works-section.component.html',
  styleUrl: './how-it-works-section.component.scss',
})
export class HowItWorksSectionComponent {
   steps = [
    { icon: 'fa-map-marker-alt', title: 'Recherchez', desc: 'Choisissez votre lieu de prise en charge.' },
    { icon: 'fa-calendar-check', title: 'Réservez', desc: 'Sélectionnez votre véhicule et réservez en un clic.' },
    { icon: 'fa-key', title: 'Récupérez', desc: 'Partez avec la voiture et profitez de votre trajet.' }
  ];
}
