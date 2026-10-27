import {Component, inject, signal} from '@angular/core';
import {Password} from 'primeng/password';
import {Checkbox} from 'primeng/checkbox';
import {Button} from 'primeng/button';
import {FormsModule} from '@angular/forms';
import {InputTextModule} from 'primeng/inputtext';
import {AuthService} from '../../core/auth/auth.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    Password,
    Checkbox,
    Button,
    FormsModule,
    InputTextModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router); // <-- Внедряем Router
  username = signal<string>('');
  password = signal<string>('');
  isRegisterPageVisible = signal<boolean>(false);

  constructor() {

  }
  login() {
    const payload = {
      username: this.username(),
      password: this.password()
    };

    this.authService.login(payload).subscribe({
      next: (data) => {
        if(data) {
          this.router.navigate(['/main']);
        }
      },
      error: (err) => {
        console.error('Ошибка входа', err);
      }
    });
    console.log('Отправка данных на Node.js сервер:', payload);
  }

  selectRegister():void {
    this.isRegisterPageVisible.set(true);
  }

  returnToLogin(): void {
    this.isRegisterPageVisible.set(false);
  }

  register(): void {
    const payload = {
      username: this.username(),
      password: this.password()
    };

    this.authService.register(payload).subscribe({
      next: (data) => {
        if(data) {
          this.router.navigate(['/main']);
        }
      },
      error: (err) => {
        console.error('Ошибка входа', err);
      }
    });
  }
}
