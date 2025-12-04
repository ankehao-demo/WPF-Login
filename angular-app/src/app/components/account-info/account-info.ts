import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-account-info',
  imports: [],
  templateUrl: './account-info.html',
  styleUrl: './account-info.css',
})
export class AccountInfo implements OnInit {
  username: string = '';
  displayPassword: string = '**********';
  private hiddenPassword: string = '';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.username = params['username'] || '';
      this.hiddenPassword = params['password'] || '';
    });
  }

  showPassword(): void {
    this.displayPassword = this.hiddenPassword;
    setTimeout(() => {
      this.displayPassword = '**********';
    }, 2500);
  }

  closeWindow(): void {
    this.router.navigate(['/login']);
  }
}
