import { Component } from '@angular/core';

@Component({
  selector: 'app-dashbord-overview',
  imports: [],
  templateUrl: './dashbord-overview.component.html',
  styleUrl: './dashbord-overview.component.scss',
})
export class DashbordOverviewComponent {
  // Données simulées – à remplacer par un service
  stats = {
    totalVehicles: 12,
    available: 8,
    rented: 3,
    pendingBookings: 5,
    monthlyRevenue: 12500
  };

  // Données pour le graphique (simplifié)
  monthlyRevenueData = [8500, 9200, 10500, 11200, 9800, 12500];
  months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'];

  // Activités récentes
  recentActivities = [
    { icon: 'fa-calendar-check', message: 'Nouvelle réservation #R001 par Ahmed Ben Ali', time: 'Il y a 2 heures', type: 'booking' },
    { icon: 'fa-plus-circle', message: 'Véhicule Toyota Corolla ajouté à la flotte', time: 'Hier à 14:30', type: 'vehicle' },
    { icon: 'fa-calendar-times', message: 'Réservation #R089 annulée par le client', time: 'Hier à 09:15', type: 'cancel' },
    { icon: 'fa-credit-card', message: 'Paiement de 450 TND reçu pour réservation #R045', time: 'Il y a 2 jours', type: 'payment' }
  ];

  constructor() { }

  ngOnInit(): void {
    // Charger les données réelles via un service
  }
}
