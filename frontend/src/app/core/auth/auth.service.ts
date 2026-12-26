import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap, shareReplay } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, CredentialsDto } from '../models/note.model';

export interface AuthResponse {
  token: string;
  username: string;
}

export interface RefreshResponse {
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/auth`;

  private readonly currentUserSignal = signal<string | null>(localStorage.getItem('username'));
  private refreshTokenRequest: Observable<ApiResponse<RefreshResponse>> | null = null;

  readonly currentUser = this.currentUserSignal.asReadonly();

  login(dto: CredentialsDto): Observable<AuthResponse | null> {
    return this.http
      .post<ApiResponse<AuthResponse>>(`${this.baseUrl}/login`, dto, { withCredentials: true })
      .pipe(
        map((res) => res.data ?? null),
        tap((data) => {
          if (data?.token) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('username', data.username);
            this.currentUserSignal.set(data.username);
          }
        })
      );
  }

  register(dto: CredentialsDto): Observable<boolean> {
    return this.http
      .post<ApiResponse<unknown>>(`${this.baseUrl}/register`, dto)
      .pipe(map((res) => res.success));
  }

  refreshToken(): Observable<ApiResponse<RefreshResponse>> {
    if (this.refreshTokenRequest) {
      return this.refreshTokenRequest;
    }

    this.refreshTokenRequest = this.http
      .post<ApiResponse<RefreshResponse>>(`${this.baseUrl}/refresh`, {}, { withCredentials: true })
      .pipe(
        tap((res) => {
          this.refreshTokenRequest = null;
          if (res.success && res.data?.token) {
            localStorage.setItem('token', res.data.token);
          }
        }),
        shareReplay(1)
      );

    return this.refreshTokenRequest;
  }

  logout(): void {
    this.http.post(`${this.baseUrl}/logout`, {}, { withCredentials: true }).subscribe();

    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.currentUserSignal.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
