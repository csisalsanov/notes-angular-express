
import { inject, Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';

export interface AuthResponse {
  token: string;
  username: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3000/api/auth'; // Настройте под свой порт

  // Сигнал, хранящий текущего пользователя (или null, если не авторизован)
  private currentUserSignal = signal<string | null>(localStorage.getItem('username'));

  // Публичный computed-сигнал для проверки авторизации в шаблонах

  /** Метод для отправки данных авторизации */
  login(dto: any): Observable<AuthResponse | null> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.baseUrl}/login`, dto).pipe(
      map((res) => res.data ?? null),
      tap((data) => {
        if (data?.token) {
          // Сохраняем данные при успешном входе
          localStorage.setItem('token', data.token);
          localStorage.setItem('username', data.username);
          this.currentUserSignal.set(data.username);
        }
      })
    );
  }

  register(dto: any): Observable<AuthResponse | null> {
    return this.http.post<ApiResponse<AuthResponse>>(`${this.baseUrl}/register`, dto).pipe(
      map((res) => res.data ?? null),
      tap((data) => {
        console.log(data);
      })
    );
  }

  /** Метод выхода из системы */
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.currentUserSignal.set(null);
  }

  /** Метод для получения токена (пригодится для перехватчика/интерцептора) */
  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
