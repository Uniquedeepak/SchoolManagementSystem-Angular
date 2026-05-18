import { Injectable } from '@angular/core';
import { CanActivate, CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

@Injectable({ providedIn: 'root' })
export class authGuard implements CanActivate {
  constructor(private auth: Auth, private router: Router) {}

  canActivate(): boolean {

    const loggedIn = this.auth.isLoggedIn();

    if (!loggedIn) {
      if (this.router.url !== '/login') {
        this.router.navigate(['/login']);
      }
      return false;
    }

    return true;
  }
}