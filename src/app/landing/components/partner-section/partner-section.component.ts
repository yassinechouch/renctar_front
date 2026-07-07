import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-partner-section',
   imports: [CommonModule, RouterModule],
  templateUrl: './partner-section.component.html',
  styleUrl: './partner-section.component.scss',
})
export class PartnerSectionComponent {
  benefits = [
    { icon: 'fa-chart-line', label: 'Plus de visibilité' },
    { icon: 'fa-calendar-plus', label: 'Plus de réservations' },
    { icon: 'fa-car', label: 'Gestion simplifiée' },
    { icon: 'fa-lock', label: 'Paiements sécurisés' },
    { icon: 'fa-tachometer-alt', label: 'Tableau de bord pro' },
    { icon: 'fa-headset', label: 'Support dédié' }
  ];
}
