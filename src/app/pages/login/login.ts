import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Auth } from '../../core/services/auth';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {

  form = {
    username: '',
    password: ''
  };

  loading = false;
  error = '';
  hide = true;

  constructor(private auth: Auth, private router: Router) {}

  login() {
    console.log('LOGIN TRIGGERED');

    if (!this.form.username || !this.form.password) {
      this.error = 'Please enter username and password';
      return;
    }

    this.loading = true;
    this.error = '';

    this.auth.login(this.form)
      .pipe(
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe({
        next: (res: any) => {

          // ✅ IMPORTANT FIX HERE
          this.auth.saveLogin(res);

          this.router.navigate(['/dashboard']);
        },

        error: (err) => {
          if (err.status === 401) {
            this.error = 'Invalid username or password';
          } else {
            this.error = 'Server error. Please try again later.';
          }
        }
      });
  }
}