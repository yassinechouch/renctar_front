import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
interface Vehicle {
  id: number;
  photo: string;
  brand: string;
  model: string;
  plate: string;
  price: number;
  availability: string;
  status: string;
}

@Component({
  selector: 'app-list-vehicule',
   imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './list-vehicule.component.html',
  styleUrl: './list-vehicule.component.scss',
})


export class ListVehiculeComponent {
   stats = { total: 0, maintenance: 0, rented: 0 };
  vehicles: Vehicle[] = [];
  filteredVehicles: Vehicle[] = [];
  searchTerm = '';

  ngOnInit() {
    this.loadVehicles();
  }

  loadVehicles() {
    // Données simulées
    this.vehicles = [
      { id: 1, photo: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=80&h=60&fit=crop', brand: 'Toyota', model: 'Corolla', plate: 'TU-123-456', price: 120, availability: 'disponible', status: 'actif' },
      { id: 2, photo: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=80&h=60&fit=crop', brand: 'Renault', model: 'Clio', plate: 'TU-789-012', price: 90, availability: 'loué', status: 'actif' },
      { id: 3, photo: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=80&h=60&fit=crop', brand: 'Mercedes', model: 'Classe A', plate: 'TU-345-678', price: 250, availability: 'maintenance', status: 'inactif' },
      { id: 4, photo: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=80&h=60&fit=crop', brand: 'BMW', model: 'Série 3', plate: 'TU-901-234', price: 220, availability: 'disponible', status: 'actif' }
    ];
    this.filteredVehicles = [...this.vehicles];
    this.updateStats();
  }

  updateStats() {
    this.stats.total = this.vehicles.length;
    this.stats.maintenance = this.vehicles.filter(v => v.availability === 'maintenance').length;
    this.stats.rented = this.vehicles.filter(v => v.availability === 'loué').length;
  }

  filterVehicles() {
    if (!this.searchTerm) {
      this.filteredVehicles = [...this.vehicles];
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredVehicles = this.vehicles.filter(v =>
        v.brand.toLowerCase().includes(term) ||
        v.model.toLowerCase().includes(term) ||
        v.plate.toLowerCase().includes(term)
      );
    }
  }

  getAvailabilityClass(availability: string): string {
    switch (availability) {
      case 'disponible': return 'available';
      case 'loué': return 'rented';
      case 'maintenance': return 'maintenance';
      default: return '';
    }
  }

  getStatusClass(status: string): string {
    return status === 'actif' ? 'status-active' : 'status-inactive';
  }

  deleteVehicle(id: number) {
    if (confirm('Supprimer ce véhicule ?')) {
      this.vehicles = this.vehicles.filter(v => v.id !== id);
      this.filteredVehicles = [...this.vehicles];
      this.updateStats();
      this.filterVehicles();
    }
  }
}
