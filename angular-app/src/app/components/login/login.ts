import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username: string = '';
  password: string = '';
  cancelHovered: boolean = false;

  private accounts: Map<string, string> = new Map();

  constructor(private router: Router) {}

  onLogin(): void {
    if (this.checkAccount(this.username, this.password)) {
      this.router.navigate(['/account-info'], {
        queryParams: { username: this.username, password: this.password }
      });
    } else {
      alert('No accounts matching the given information were found.\nAre you sure you typed the correct information?');
    }
  }

  onRegister(): void {
    if (!this.username && !this.password) {
      alert('Please specify a username and password to register.');
    } else if (!this.username) {
      alert('Please specify a username to register.');
    } else if (!this.password) {
      alert('Please specify a password to register.');
    } else if (this.checkAccount(this.username, this.password)) {
      alert('Cannot overwrite existing account from login window.');
    } else {
      this.accounts.set(this.username, this.password);
      alert('Account registered successfully! You can now login.');
    }
  }

  onCancel(): void {
    window.close();
  }

  private checkAccount(username: string, password: string): boolean {
    return this.accounts.has(username) && this.accounts.get(username) === password;
  }
}
