import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

import { FeeService } from '../../../core/services/fee';

@Component({
  selector: 'app-receipts',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    MatIconModule
  ],
  templateUrl: './receipts.html',
  styleUrl: './receipts.scss'
})
export class Receipts {

  form: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private service: FeeService,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      receiptNo: ['', Validators.required]
    });
  }

  // ================= VIEW =================
  view() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const receiptNo = this.form.value.receiptNo;

    window.open(this.service.getReceiptUrl(receiptNo, false), '_blank');
  }

  // ================= DOWNLOAD =================
  download() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const receiptNo = this.form.value.receiptNo;

    window.open(this.service.getReceiptUrl(receiptNo, true), '_blank');
  }
}