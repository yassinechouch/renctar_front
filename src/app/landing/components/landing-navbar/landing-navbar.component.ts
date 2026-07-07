import { Component , HostListener} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing-navbar',
  imports: [CommonModule, RouterModule],
  templateUrl: './landing-navbar.component.html',
  styleUrl: './landing-navbar.component.scss',
})
export class LandingNavbarComponent {
  isNavbarScrolled = false;

  constructor(private router: Router) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isNavbarScrolled = window.scrollY > 50;
  }

  goToPartnerRegister() {
    this.router.navigate(['/auth/register-agence'], { queryParams: { type: 'partner' } });
  }
}
