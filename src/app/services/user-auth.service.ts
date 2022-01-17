import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface LoginAuth {
  username: string;
  password: string;
}

@Injectable()
export class UserAuthService {
  constructor(private router: Router) {}

  login(tokenValue: string): void {
    sessionStorage.setItem('isLoggedIn', 'true');
    sessionStorage.setItem('token', tokenValue);
    this.router.navigate(['']);
  }

  logout(): void {
    sessionStorage.setItem('isLoggedIn','false');
    sessionStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  get isUserLoggedIn(): boolean {
    return JSON.parse(sessionStorage.getItem('isLoggedIn')!);
  }
}
