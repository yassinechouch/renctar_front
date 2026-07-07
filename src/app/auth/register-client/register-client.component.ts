import { Component, signal, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-register-client',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './register-client.component.html',
  styleUrls: ['./register-client.component.scss']
})
export class RegisterClientComponent implements OnInit {
  userType: 'client' | 'partner' = 'client';
  clientForm!: FormGroup;
  partnerForm!: FormGroup;
  isLoading = false;
  showPassword = false;
  showConfirmPassword = false;
  errorMessage = '';

  profilePreview = signal<string | null>(null);
  drivingLicensePreview = signal<string | null>(null);
  logoPreview = signal<string | null>(null);

  selectedProfileImage: File | null = null;
  selectedDrivingLicense: File | null = null;
  selectedLogo: File | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    console.log('✅ RegisterClientComponent initialized');
  }

  ngOnInit(): void {
    console.log('🔄 ngOnInit called');
    this.initForms();
  }

  initForms() {
    console.log('📝 Initializing forms');
    
    this.clientForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{8,}$/)]],
      address: ['', Validators.required],
      acceptTerms: [false, Validators.requiredTrue]
    }, { 
      validators: this.passwordMatchValidator 
    });

    this.partnerForm = this.fb.group({
      agencyName: ['', [Validators.required, Validators.minLength(2)]],
      ownerName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{8,}$/)]],
      agencyAddress: ['', Validators.required],
      businessRegNumber: ['', Validators.required],
      acceptTerms: [false, Validators.requiredTrue]
    }, { 
      validators: this.passwordMatchValidator 
    });
    
    console.log('✅ Forms initialized');
  }

  passwordMatchValidator(group: FormGroup) {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }

  setUserType(type: 'client' | 'partner') {
    console.log('🔄 Changing user type to:', type);
    this.userType = type;
    this.errorMessage = '';
    this.profilePreview.set(null);
    this.drivingLicensePreview.set(null);
    this.logoPreview.set(null);
    this.selectedProfileImage = null;
    this.selectedDrivingLicense = null;
    this.selectedLogo = null;
  }

  // Getters Client
  get clientFirstName() { return this.clientForm.get('firstName'); }
  get clientLastName() { return this.clientForm.get('lastName'); }
  get clientEmail() { return this.clientForm.get('email'); }
  get clientPassword() { return this.clientForm.get('password'); }
  get clientConfirmPassword() { return this.clientForm.get('confirmPassword'); }
  get clientPhone() { return this.clientForm.get('phone'); }
  get clientAddress() { return this.clientForm.get('address'); }
  get clientAcceptTerms() { return this.clientForm.get('acceptTerms'); }

  // Getters Partenaire
  get partnerAgencyName() { return this.partnerForm.get('agencyName'); }
  get partnerOwnerName() { return this.partnerForm.get('ownerName'); }
  get partnerEmail() { return this.partnerForm.get('email'); }
  get partnerPassword() { return this.partnerForm.get('password'); }
  get partnerConfirmPassword() { return this.partnerForm.get('confirmPassword'); }
  get partnerPhone() { return this.partnerForm.get('phone'); }
  get partnerAgencyAddress() { return this.partnerForm.get('agencyAddress'); }
  get partnerBusinessRegNumber() { return this.partnerForm.get('businessRegNumber'); }
  get partnerAcceptTerms() { return this.partnerForm.get('acceptTerms'); }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  // --- Uploads ---
  onProfileImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      console.log('📸 Profile image selected:', file.name);
      this.selectedProfileImage = file;
      const reader = new FileReader();
      reader.onload = () => this.profilePreview.set(reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  onDrivingLicenseSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      console.log('📸 Driving license selected:', file.name);
      this.selectedDrivingLicense = file;
      const reader = new FileReader();
      reader.onload = () => this.drivingLicensePreview.set(reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  removeProfileImage() {
    this.profilePreview.set(null);
    this.selectedProfileImage = null;
    const input = document.getElementById('profileImage') as HTMLInputElement;
    if (input) input.value = '';
  }

  removeDrivingLicenseImage() {
    this.drivingLicensePreview.set(null);
    this.selectedDrivingLicense = null;
    const input = document.getElementById('drivingLicense') as HTMLInputElement;
    if (input) input.value = '';
  }

  onLogoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      console.log('📸 Logo selected:', file.name);
      this.selectedLogo = file;
      const reader = new FileReader();
      reader.onload = () => this.logoPreview.set(reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  removeLogo() {
    this.logoPreview.set(null);
    this.selectedLogo = null;
    const input = document.getElementById('agencyLogo') as HTMLInputElement;
    if (input) input.value = '';
  }

  // ================= SOUMISSION =================
  onSubmit() {
    console.log('🟢 === onSubmit START ===');
    console.log('🟢 userType:', this.userType);
    
    const form = this.userType === 'client' ? this.clientForm : this.partnerForm;
    
    console.log('🟢 Form valid:', form.valid);
    console.log('🟢 Form value:', form.value);
    console.log('🟢 Form errors:', form.errors);
    
    if (form.invalid) {
      console.log('🔴 Form is invalid - showing errors');
      form.markAllAsTouched();
      
      // Afficher les erreurs de chaque champ
      Object.keys(form.controls).forEach(key => {
        const control = form.get(key);
        if (control?.invalid) {
          console.log(`  🔴 ${key}:`, control.errors);
        }
      });
      
      const firstInvalid = document.querySelector('.is-invalid');
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    console.log('🟢 Form is valid, starting submission...');
    this.isLoading = true;
    this.errorMessage = '';

    const formData = new FormData();
    const values = form.value;

    // Ajouter tous les champs
    Object.keys(values).forEach(key => {
      if (values[key] !== null && values[key] !== undefined && values[key] !== '') {
        console.log(`📤 Adding ${key}:`, typeof values[key] === 'string' ? values[key] : 'non-string');
        formData.append(key, values[key]);
      }
    });

    // Ajouter les fichiers
    if (this.userType === 'client') {
      if (this.selectedProfileImage) {
        console.log('📤 Adding profileImage:', this.selectedProfileImage.name);
        formData.append('profileImage', this.selectedProfileImage);
      }
      if (this.selectedDrivingLicense) {
        console.log('📤 Adding drivingLicenseImage:', this.selectedDrivingLicense.name);
        formData.append('drivingLicenseImage', this.selectedDrivingLicense);
      }
    } else {
      if (this.selectedLogo) {
        console.log('📤 Adding logo:', this.selectedLogo.name);
        formData.append('logo', this.selectedLogo);
      }
    }

    console.log('📤 Calling API with FormData...');
    
    // === VERSION AVEC FORMDATA ===
    const registerObservable = this.userType === 'client' 
      ? this.authService.registerClient(formData)
      : this.authService.registerAgency(formData);

    registerObservable.subscribe({
      next: (response) => {
        console.log('✅ === SUCCESS ===', response);
        this.isLoading = false;
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('❌ === ERROR ===', error);
        console.error('❌ Error status:', error.status);
        console.error('❌ Error message:', error.message);
        console.error('❌ Error error:', error.error);
        this.isLoading = false;
        
        if (error.error?.message) {
          this.errorMessage = error.error.message;
        } else if (error.message) {
          this.errorMessage = error.message;
        } else {
          this.errorMessage = 'Erreur lors de l\'inscription. Veuillez réessayer.';
        }
        
        console.log('🔴 Error message to display:', this.errorMessage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
}