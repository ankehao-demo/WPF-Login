import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { LoginFormComponent, LoginCredentials } from './components/login-form';
import {
  AccountInformationComponent,
  AccountInformationData,
} from './components/account-information';
import { SettingsService } from './services';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LoginFormComponent, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  isLoggedIn = false;
  currentUser: LoginCredentials | null = null;
  showSettings = false;

  constructor(
    private dialog: MatDialog,
    public settingsService: SettingsService
  ) {}

  onLogin(credentials: LoginCredentials): void {
    console.log('Login attempt:', credentials.username);
    this.currentUser = credentials;
    this.isLoggedIn = true;
  }

  onRegister(credentials: LoginCredentials): void {
    console.log('Register attempt:', credentials.username);
    this.currentUser = credentials;
    this.isLoggedIn = true;
  }

  onCancel(): void {
    console.log('Login cancelled');
  }

  openAccountInfo(): void {
    if (this.currentUser) {
      const dialogData: AccountInformationData = {
        username: this.currentUser.username,
        password: this.currentUser.password,
      };
      this.dialog.open(AccountInformationComponent, {
        data: dialogData,
        width: '300px',
      });
    }
  }

  openSettings(): void {
    this.showSettings = !this.showSettings;
  }

  toggleTopmost(): void {
    this.settingsService.toggleTopmost();
  }

  toggleMinToTaskbar(): void {
    this.settingsService.toggleMinToTaskbar();
  }

  signOut(): void {
    this.isLoggedIn = false;
    this.currentUser = null;
    this.showSettings = false;
  }
}
