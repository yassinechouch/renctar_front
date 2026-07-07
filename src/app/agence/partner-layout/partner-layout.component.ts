import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { PartnerNavbarComponent } from '../partner-navbar//partner-navbar.component';
import { SidebarComponent } from '../../layouts/sidebar/sidebar.component';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-partner-layout',
  standalone: true,
  imports: [
    CommonModule,           // ✅ AJOUTER CommonModule
    RouterOutlet,           // ✅ AJOUTER RouterOutlet
    PartnerNavbarComponent, // ✅ Vérifier que le chemin est correct
    SidebarComponent        // ✅ Vérifier que le chemin est correct
  ],
  templateUrl: './partner-layout.component.html',
  styleUrls: ['./partner-layout.component.scss']
})
export class PartnerLayoutComponent implements OnInit {
  agencyName = 'Mon Agence';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (user) {
      this.agencyName = user.agencyName || user.email || 'Mon Agence';
    }
  }

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}