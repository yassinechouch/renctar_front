import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-stats-section',
   imports: [CommonModule, RouterModule],
  templateUrl: './stats-section.component.html',
  styleUrl: './stats-section.component.scss',
})
export class StatsSectionComponent {
    stats = [
    { label: 'Véhicules disponibles', value: 500, suffix: '+' },
    { label: 'Clients satisfaits', value: 1200, suffix: '+' },
    { label: 'Partenaires agences', value: 50, suffix: '+' },
    { label: 'Villes couvertes', value: 20, suffix: '+' }
  ];

  // Animation des compteurs
  currentValues: number[] = [];

  ngOnInit() {
    this.currentValues = this.stats.map(() => 0);
    this.animateCounters();
  }

  animateCounters() {
    this.stats.forEach((stat, index) => {
      const duration = 2000;
      const steps = 60;
      const increment = stat.value / steps;
      let current = 0;
      const interval = duration / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.value) {
          current = stat.value;
          clearInterval(timer);
        }
        this.currentValues[index] = Math.floor(current);
      }, interval);
    });
  }

}
