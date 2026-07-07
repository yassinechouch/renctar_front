import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, timeout } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

// ================= DÉFINITION DES TYPES =================
export interface LoginResponse {
  success: boolean;
  token: string;
  user: {
    _id: string;
    email: string;
    phone?: string;
    status?: string;
    role: string;
    firstName?: string;
    lastName?: string;
    address?: string;
    profileImage?: string;
    drivingLicenseImage?: string;
    idCardImage?: string;
    agencyName?: string;
    ownerName?: string;
    registrationNumber?: string;
    logo?: string;
    agencyStatus?: string;
    subscriptionStatus?: string;
    createdAt?: string;
    updatedAt?: string;
  };
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  token: string;
  user: any;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5000/api/auth';

  constructor(private http: HttpClient) {
    console.log('✅ AuthService initialized with URL:', this.apiUrl);
    this.checkStorageOnInit();
  }

  // ================= VÉRIFICATION AU DÉMARRAGE =================
  private checkStorageOnInit(): void {
    console.log('🔍 === VÉRIFICATION STORAGE AU DÉMARRAGE ===');
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    console.log('Token:', token ? `✅ présent (${token.substring(0, 20)}...)` : '❌ absent');
    console.log('User:', user ? '✅ présent' : '❌ absent');
    if (user) {
      try {
        const parsed = JSON.parse(user);
        console.log('Role:', parsed.role);
        console.log('Email:', parsed.email);
      } catch (e) {
        console.error('❌ Erreur parsing:', e);
      }
    }
    console.log('🔍 === FIN ===');
  }

  // ================= LOGIN AVEC TYPES =================
  login(email: string, password: string): Observable<LoginResponse> {
    console.log('📤 === LOGIN START ===');
    console.log('📤 Email:', email);
    console.log('📤 URL:', `${this.apiUrl}/login`);

    const options = {
      withCredentials: true,
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      })
    };

    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { email, password }, options)
      .pipe(
        timeout(30000),
        tap((response: LoginResponse) => {
          console.log('✅ === LOGIN RESPONSE ===');
          console.log('✅ Response reçue:', response);
          console.log('✅ Success:', response.success);
          console.log('✅ Token présent:', !!response.token);
          console.log('✅ User présent:', !!response.user);
          
          if (response && response.token) {
            console.log('💾 === TENTATIVE DE STOCKAGE ===');
            
            try {
              localStorage.setItem('token', response.token);
              console.log('✅ Token stocké avec succès');
              
              if (response.user) {
                const userStr = JSON.stringify(response.user);
                localStorage.setItem('user', userStr);
                console.log('✅ User stocké avec succès');
              }
              
              this.verifyStorageAfterLogin();
              
            } catch (error) {
              console.error('❌ ERREUR DE STOCKAGE:', error);
              if (error instanceof Error) {
                console.error('❌ Message:', error.message);
              }
            }
          } else {
            console.warn('⚠️ Pas de token ou user dans la réponse');
          }
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('❌ === LOGIN ERROR ===');
          console.error('❌ Status:', error.status);
          console.error('❌ Message:', error.message);
          console.error('❌ Error object:', error.error);
          return throwError(() => error);
        })
      );
  }

  // ================= VÉRIFICATION APRÈS STOCKAGE =================
  private verifyStorageAfterLogin(): void {
    console.log('🔍 === VÉRIFICATION APRÈS STOCKAGE ===');
    
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    console.log('🔍 Token dans localStorage:', token ? `✅ présent (${token.substring(0, 30)}...)` : '❌ absent');
    console.log('🔍 User dans localStorage:', user ? '✅ présent' : '❌ absent');
    
    if (token) {
      console.log('🔍 Longueur du token:', token.length);
    }
    
    if (user) {
      try {
        const parsed = JSON.parse(user);
        console.log('🔍 User parsé:', parsed);
        console.log('🔍 Role:', parsed.role);
        console.log('🔍 Email:', parsed.email);
      } catch (e) {
        console.error('❌ Erreur parsing user:', e);
      }
    }
    
    console.log('🔍 === FIN VÉRIFICATION ===');
  }

  // ================= GET USER =================
  getUser(): any {
    console.log('🔍 === GET USER ===');
    const userData = localStorage.getItem('user');
    
    if (!userData) {
      console.log('🔍 Aucun user trouvé dans localStorage');
      return null;
    }
    
    try {
      const parsed = JSON.parse(userData);
      console.log('🔍 User récupéré avec succès:', parsed);
      console.log('🔍 Role:', parsed.role);
      return parsed;
    } catch (error) {
      console.error('❌ Erreur parsing user:', error);
      return null;
    }
  }

  // ================= GET TOKEN =================
  getToken(): string | null {
    const token = localStorage.getItem('token');
    console.log('🔍 GET TOKEN:', token ? '✅ présent' : '❌ absent');
    return token;
  }

  // ================= IS LOGGED IN =================
  isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    const result = !!(token && user);
    console.log('🔍 IS LOGGED IN:', result);
    return result;
  }

  // ================= VÉRIFICATION MANUELLE =================
  checkStorage(): void {
    console.log('🔍 === VÉRIFICATION MANUELLE DU STOCKAGE ===');
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    console.log('Token:', token);
    console.log('User:', user);
    
    if (user) {
      try {
        const parsed = JSON.parse(user);
        console.log('User parsé:', parsed);
        console.log('Role:', parsed.role);
      } catch (e) {
        console.error('Erreur parsing:', e);
      }
    }
    
    console.log('🔍 === FIN VÉRIFICATION ===');
  }

  // ================= LOGOUT =================
  logout(): void {
    console.log('🚪 === LOGOUT ===');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    console.log('🚪 === LOGOUT END ===');
  }

  // ================= INSCRIPTION CLIENT =================
  registerClient(formData: FormData): Observable<RegisterResponse> {
    console.log('📤 registerClient called');
    console.log('📤 URL:', `${this.apiUrl}/register/client`);
    
    formData.forEach((value, key) => {
      if (value instanceof File) {
        console.log(`  ${key}: File(${value.name}, ${value.size} bytes, ${value.type})`);
      } else {
        console.log(`  ${key}:`, value);
      }
    });

    const options = { withCredentials: true };
    return this.http.post<RegisterResponse>(`${this.apiUrl}/register/client`, formData, options)
      .pipe(
        timeout(30000),
        tap((response: RegisterResponse) => {
          console.log('✅ registerClient success:', response);
          if (response && response.token) {
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            this.verifyStorageAfterLogin();
          }
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('❌ registerClient error:', error);
          return throwError(() => error);
        })
      );
  }

  // ================= INSCRIPTION AGENCE =================
  registerAgency(formData: FormData): Observable<RegisterResponse> {
    console.log('📤 registerAgency called');
    console.log('📤 URL:', `${this.apiUrl}/register/agency`);
    
    formData.forEach((value, key) => {
      if (value instanceof File) {
        console.log(`  ${key}: File(${value.name}, ${value.size} bytes)`);
      } else {
        console.log(`  ${key}:`, value);
      }
    });

    const options = { withCredentials: true };
    return this.http.post<RegisterResponse>(`${this.apiUrl}/register/agency`, formData, options)
      .pipe(
        timeout(30000),
        tap((response: RegisterResponse) => {
          console.log('✅ registerAgency success:', response);
          if (response && response.token) {
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            this.verifyStorageAfterLogin();
          }
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('❌ registerAgency error:', error);
          return throwError(() => error);
        })
      );
  }

  // ================= INSCRIPTION CLIENT (JSON) =================
  registerClientJson(data: any): Observable<RegisterResponse> {
    console.log('📤 registerClientJson called');
    console.log('📤 Data:', data);
    
    return this.http.post<RegisterResponse>(`${this.apiUrl}/register/client`, data)
      .pipe(
        timeout(30000),
        tap((response: RegisterResponse) => {
          console.log('✅ registerClientJson success:', response);
          if (response && response.token) {
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            this.verifyStorageAfterLogin();
          }
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('❌ registerClientJson error:', error);
          return throwError(() => error);
        })
      );
  }

  // ================= AUTRES =================
  getProfile(): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(`${this.apiUrl}/me`, { headers, withCredentials: true })
      .pipe(catchError(this.handleError));
  }

  updateProfile(formData: FormData): Observable<any> {
    const token = this.getToken();
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.put(`${this.apiUrl}/me`, formData, { headers, withCredentials: true })
      .pipe(catchError(this.handleError));
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/forgot-password`, { email })
      .pipe(catchError(this.handleError));
  }

  resetPassword(token: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/reset-password/${token}`, { password })
      .pipe(catchError(this.handleError));
  }

  // ================= GESTION DES ERREURS =================
  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('❌ API Error:', error);
    let errorMessage = 'Une erreur est survenue';
    
    if (error.error?.message) {
      errorMessage = error.error.message;
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    return throwError(() => new Error(errorMessage));
  }
}