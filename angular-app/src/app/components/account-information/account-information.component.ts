import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

export interface AccountInformationData {
  username: string;
  password: string;
}

@Component({
  selector: 'app-account-information',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  templateUrl: './account-information.component.html',
  styleUrl: './account-information.component.scss',
})
export class AccountInformationComponent {
  displayPassword = '**********';
  private hiddenPassword: string;
  private passwordVisible = false;
  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor(
    public dialogRef: MatDialogRef<AccountInformationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: AccountInformationData
  ) {
    this.hiddenPassword = data.password;
  }

  showPassword(): void {
    if (this.passwordVisible) {
      return;
    }

    this.passwordVisible = true;
    this.displayPassword = this.hiddenPassword;

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    this.timeoutId = setTimeout(() => {
      this.displayPassword = '**********';
      this.passwordVisible = false;
      this.timeoutId = null;
    }, 2500);
  }

  closeDialog(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    this.dialogRef.close();
  }
}
