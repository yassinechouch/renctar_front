import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Output() logout = new EventEmitter<void>();

  menuItems = [
    { icon: 'fas fa-tachometer-alt', label: 'Dashboard', route: '/partner/dashboard' },
    { icon: 'fas fa-car', label: 'véhicules', route: '/agence/vehicules' },
    { icon: 'fas fa-calendar-alt', label: 'Réservations', route: '/partner/bookings' },
    { icon: 'fas fa-chart-line', label: 'Revenus', route: '/partner/revenue' },
    { icon: 'fas fa-users', label: 'Clients', route: '/partner/clients' },
    { icon: 'fas fa-star', label: 'Avis & Évaluations', route: '/partner/reviews' },
    { icon: 'fas fa-building', label: 'Profil Agence', route: '/partner/profile' },
  ];

  onLogout() {
    this.logout.emit();
  }
}