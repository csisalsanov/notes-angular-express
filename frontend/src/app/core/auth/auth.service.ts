import { Injectable, inject, signal } from '@angular/core';
import { HttpContext, HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { EMPTY, catchError, finalize, map, Observable, shareReplay, Subject, takeUntil, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, CredentialsDto } from '../models/note.model';
import { SKIP_AUTH_INTERCEPTOR } from './auth-context';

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
  private readonly router = inject(Router);
  private readonly baseUrl = `${environment.apiUrl}/auth`;
  private readonly logout$ = new Subject<void>();

  private readonly currentUserSignal = signal<string | null>(localStorage.getItem('username'));
  private refreshTokenRequest: Observable<ApiResponse<RefreshResponse>> | null = null;

  readonly currentUser = this.currentUserSignal.asReadonly();

  login(dto: CredentialsDto): Observable<AuthResponse | null> {
    return this.authPost<ApiResponse<AuthResponse>>('login', dto, true).pipe(
      map((res) => res.data ?? null),
      tap((data) => {
        if (data?.token) {
          this.applySession(data.token, data.username);
        }
      })
    );
  }

  register(dto: CredentialsDto): Observable<boolean> {
    return this.authPost<ApiResponse<unknown>>('register', dto).pipe(
      map((res) => res.success)
    );
  }

  refreshToken(): Observable<ApiResponse<RefreshResponse>> {
    this.refreshTokenRequest ??= this.authPost<ApiResponse<RefreshResponse>>(
      'refresh',
      {},
      true
    ).pipe(
      takeUntil(this.logout$),
      tap((res) => {
        if (res.success && res.data?.token) {
          localStorage.setItem('token', res.data.token);
        }
      }),
      finalize(() => {
        this.refreshTokenRequest = null;
      }),
      shareReplay({ bufferSize: 1, refCount: true })
    );

    return this.refreshTokenRequest;
  }

  logout(): void {
    if (this.currentUserSignal() === null && this.getToken() === null) {
      return;
    }

    this.clearSession();

    this.authPost('logout', {}, true)
      .pipe(catchError(() => EMPTY))
      .subscribe();
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  clearSession(): void {
    this.logout$.next();
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.currentUserSignal.set(null);
    this.refreshTokenRequest = null;
    void this.router.navigate(['/'], { replaceUrl: true });
  }

  private applySession(token: string, username: string): void {
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
    this.currentUserSignal.set(username);
  }

  private authPost<T>(path: string, body: unknown, withCredentials = false): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}/${path}`, body, {
      withCredentials,
      context: new HttpContext().set(SKIP_AUTH_INTERCEPTOR, true),
    });
  }
}
