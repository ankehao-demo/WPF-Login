import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { LoginCredentials } from './login-form.types';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTooltipModule,
  ],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.scss',
})
export class LoginFormComponent {
  @Output() login = new EventEmitter<LoginCredentials>();
  @Output() register = new EventEmitter<LoginCredentials>();
  @Output() cancel = new EventEmitter<void>();

  loginForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.maxLength(30)]],
      password: ['', [Validators.required, Validators.maxLength(30)]],
    });
  }

  onLogin(): void {
    if (this.loginForm.valid) {
      this.login.emit({
        username: this.loginForm.get('username')?.value,
        password: this.loginForm.get('password')?.value,
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  onRegister(): void {
    if (this.loginForm.valid) {
      this.register.emit({
        username: this.loginForm.get('username')?.value,
        password: this.loginForm.get('password')?.value,
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  get usernameError(): string {
    const control = this.loginForm.get('username');
    if (control?.hasError('required')) {
      return 'Username is required';
    }
    if (control?.hasError('maxlength')) {
      return 'Username cannot exceed 30 characters';
    }
    return '';
  }

  get passwordError(): string {
    const control = this.loginForm.get('password');
    if (control?.hasError('required')) {
      return 'Password is required';
    }
    if (control?.hasError('maxlength')) {
      return 'Password cannot exceed 30 characters';
    }
    return '';
  }
}
