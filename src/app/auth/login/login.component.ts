import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  showPassword = false;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });

    if (this.authService.isLoggedIn()) {
      this.redirectBasedOnRole();
    }
  }

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  // ================= REDIRECTION SELON LE RÔLE =================
  private redirectBasedOnRole(): void {
    const user = this.authService.getUser();
    console.log('🔄 Redirection basée sur le rôle:', user?.role);
    console.log('📦 User complet:', user);
    
    if (!user) {
      console.log('🔴 Aucun utilisateur, redirection vers /');
      this.router.navigate(['/']);
      return;
    }

    // Vérifier le rôle exact
    const role = user.role;
    console.log('🎯 Rôle détecté:', role);

    switch (role) {
      case 'agency':
        console.log('🚗 Redirection vers /agence/dashboard');
        this.router.navigate(['/agence/dashboard']);
        break;
      case 'admin':
      case 'superadmin':
        console.log('🛡️ Redirection vers /admin/dashboard');
        this.router.navigate(['/admin/dashboard']);
        break;
      case 'client':
      default:
        console.log('👤 Redirection vers /');
        this.router.navigate(['/']);
        break;
    }
  }

  // ================= SOUMISSION =================
  // login.component.ts
onSubmit() {
  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    return;
  }

  this.isLoading = true;
  this.errorMessage = '';

  const { email, password } = this.loginForm.value;

  this.authService.login(email, password).subscribe({
    next: (response) => {
      console.log('✅ Login réussi', response);
      this.isLoading = false;
      
      // Vérifier le stockage
      this.authService.checkStorage();
      
      // Redirection
      setTimeout(() => {
        const user = this.authService.getUser();
        console.log('👤 User après login:', user);
        
        if (user?.role === 'agency') {
          console.log('🚗 Redirection vers /agence/dashboard');
          this.router.navigate(['/agence/dashboard']);
        } else {
          console.log('🏠 Redirection vers /');
          this.router.navigate(['/']);
        }
      }, 500);
    },
    error: (error) => {
      console.error('❌ Erreur login', error);
      this.isLoading = false;
      this.errorMessage = error.message || 'Erreur de connexion';
    }
  });
}

  onForgotPassword(event: Event) {
    event.preventDefault();
    this.router.navigate(['/auth/forgot-password']);
  }

  onSocialLogin(provider: string) {
    console.log(`Login with ${provider}`);
  }
}