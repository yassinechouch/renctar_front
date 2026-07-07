import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-reasons-section',
   imports: [CommonModule, RouterModule],
  templateUrl: './reasons-section.component.html',
  styleUrl: './reasons-section.component.scss',
})
export class ReasonsSectionComponent {
    reasons = [
    { icon: 'fa-shield-alt', title: 'Sécurité garantie', desc: 'Véhicules vérifiés et assurés' },
    { icon: 'fa-clock', title: 'Disponibilité 24/7', desc: 'Service client à votre écoute' },
    { icon: 'fa-euro-sign', title: 'Meilleurs tarifs', desc: 'Prix compétitifs sans surprise' },
    { icon: 'fa-star', title: 'Qualité premium', desc: 'Véhicules récents et entretenus' }
  ];
}
