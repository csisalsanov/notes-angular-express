import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Password } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { provideTranslocoScope, TranslocoPipe } from '@jsverse/transloco';
import { LanguageSwitcher } from '../../../../shared/language-switcher/language-switcher.component';
import { AuthService } from '../../data-access/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    Password,
    ButtonModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    TranslocoPipe,
    LanguageSwitcher,
  ],
  providers: [provideTranslocoScope('AUTH')],
  templateUrl: './login.template.html',
  styleUrl: './login.component.scss',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly isRegisterPageVisible = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  login(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage.set(null);
    this.authService.login(this.form.getRawValue()).subscribe({
      next: (data) => {
        if (data) {
          this.router.navigate(['/main']);
        }
      },
      error: () => this.errorMessage.set('AUTH.LOGIN.ERRORS.SIGN_IN_FAILED'),
    });
  }

  register(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage.set(null);
    this.authService.register(this.form.getRawValue()).subscribe({
      next: (isSuccess) => {
        if (!isSuccess) {
          this.errorMessage.set('AUTH.LOGIN.ERRORS.REGISTRATION_FAILED');
          return;
        }

        this.isRegisterPageVisible.set(false);
        this.form.controls.password.reset('');
      },
      error: () => this.errorMessage.set('AUTH.LOGIN.ERRORS.REGISTRATION_FAILED_DUPLICATE'),
    });
  }

  selectRegister(): void {
    this.errorMessage.set(null);
    this.isRegisterPageVisible.set(true);
  }

  returnToLogin(): void {
    this.errorMessage.set(null);
    this.isRegisterPageVisible.set(false);
  }
}
