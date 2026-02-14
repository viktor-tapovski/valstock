import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    if (this.isLoggedIn) {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }

  get isLoggedIn(): boolean {
    const loginStatus = sessionStorage.getItem('isLoggedIn');
    if (loginStatus === null) {
      return false;
    }
    try {
      return JSON.parse(loginStatus);
    } catch (e) {
      return false;
    }
  }
}
