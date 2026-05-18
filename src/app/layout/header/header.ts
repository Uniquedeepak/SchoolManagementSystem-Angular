import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { Router } from '@angular/router';

import { Auth } from '../../core/services/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule
  ],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header {

  @Output() toggleSidebar = new EventEmitter<void>();

  user: any = null;

  constructor(private auth: Auth, private router: Router) {
    this.loadUser();
  }

  loadUser() {
    this.user = this.auth.getUser();
  }

  get role(): string {
    return this.user?.roles?.[0] || 'User';
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}