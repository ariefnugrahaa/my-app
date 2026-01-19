import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, BehaviorSubject } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { ApiResponse } from '../models/api-response.model';
import { LoginRequest, LoginResponseData } from '../models/auth.model';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  private apiUrl = `${environment.apiUrl}/auth`;
  private readonly TOKEN_KEY = 'token';
  private readonly USER_KEY = 'api_user';

  // RxJS State Management
  private currentUserSubject = new BehaviorSubject<LoginResponseData | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    this.autoLogin();
  }

  // Restore user state from localStorage on app start
  private autoLogin(): void {
    if (isPlatformBrowser(this.platformId)) {
      const savedUser = this.getUserFromStorage();
      const savedToken = this.getTokenFromStorage();

      if (savedUser && savedToken) {
        this.currentUserSubject.next(savedUser);
      }
    }
  }

  login(credentials: LoginRequest): Observable<ApiResponse<LoginResponseData>> {
    return this.http.post<ApiResponse<LoginResponseData>>(`${this.apiUrl}/login`, credentials)
      .pipe(
        tap((response) => {
          if (response.statusCode === 200 && response.data?.token) {
            this.saveToken(response.data.token);
            this.saveUser(response.data);

            // Emit new user state
            this.currentUserSubject.next(response.data);
          }
        }),
      );
  }

  saveToken(token: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.TOKEN_KEY, token);
    }
  }

  getToken(): string | null {
    // Prefer in-memory state if available, valid check could be added here
    // But for now, we stick to storage for the token getter used by interceptors
    return this.getTokenFromStorage();
  }

  private getTokenFromStorage(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.TOKEN_KEY);
    }
    return null;
  }

  saveUser(user: LoginResponseData): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    }
  }

  // Helper to read raw storage, separate from the observable source
  private getUserFromStorage(): LoginResponseData | null {
    if (isPlatformBrowser(this.platformId)) {
      const userStr = localStorage.getItem(this.USER_KEY);
      if (userStr) {
        try {
          return JSON.parse(userStr);
        } catch {
          return null;
        }
      }
    }
    return null;
  }

  // Public getter if you need the value synchronously (snapshot)
  get currentUserValue(): LoginResponseData | null {
    return this.currentUserSubject.value;
  }

  getUser(): LoginResponseData | null {
    return this.currentUserSubject.value;
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.USER_KEY);
    }
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!this.currentUserSubject.value; // Reactive check
  }
}
