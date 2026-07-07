import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-partner-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './partner-navbar.component.html',
  styleUrls: ['./partner-navbar.component.scss']
})
export class PartnerNavbarComponent {
  @Input() agencyName = 'Mon Agence';
  notificationCount = 3;
  showProfileMenu = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSearch(event: Event) {
    const term = (event.target as HTMLInputElement).value;
    console.log('Recherche globale:', term);
  }

  toggleProfileMenu() {
    this.showProfileMenu = !this.showProfileMenu;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  goToProfile() {
    this.router.navigate(['/partner/profile']);
    this.showProfileMenu = false;
  }
}