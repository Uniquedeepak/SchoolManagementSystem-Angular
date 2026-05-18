import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';

import { FeeService } from '../../../core/services/fee';
import { MatToolbar } from '@angular/material/toolbar';

@Component({
  selector: 'app-late-rules',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatSelectModule,
    MatToolbar
  ],
  templateUrl: './late-rules.html',
  styleUrl: './late-rules.scss'
})
export class LateRules implements OnInit {

  data = new MatTableDataSource<any>([]);

  columns = [
    'graceDays',
    'dailyPenalty',
    'maxPenalty',
    'isPercentage',
    'actions'
  ];

  editingRowId: string | null = null;

  constructor(
    private service: FeeService,
    private snack: MatSnackBar
  ) {}

  ngOnInit() {
    this.load();
  }

  // ================= LOAD =================
  load() {
    this.service.getLateRules().subscribe(res => {
      this.data.data = res ?? [];
      this.editingRowId = null;
    });
  }

  // ================= ADD =================
  addRow() {
    this.data.data = [
      {
        id: null,
        graceDays: null,
        dailyPenalty: null,
        maxPenalty: null,
        isPercentage: false,
        isNew: true
      },
      ...this.data.data
    ];
  }

  // ================= EDIT =================
  edit(row: any) {
    this.editingRowId = row.id;
  }

  cancelEdit() {
    this.editingRowId = null;
    this.load();
  }

  // ================= SAVE =================
  save(row: any) {

    const payload = {
      id: row.id ?? '00000000-0000-0000-0000-000000000000',
      graceDays: row.graceDays,
      dailyPenalty: row.dailyPenalty,
      maxPenalty: row.maxPenalty,
      isPercentage: row.isPercentage
    };

    const req = row.isNew
      ? this.service.createLateRule(payload)
      : this.service.updateLateRule(row.id, payload);

    req.subscribe(() => {
      this.snack.open('Saved', 'OK', { duration: 2000 });
      this.load();
    });
  }

  // ================= DELETE =================
  delete(row: any) {

    if (row.isNew) {
      this.data.data = this.data.data.filter(x => x !== row);
      return;
    }

    this.service.deleteLateRule(row.id).subscribe(() => {
      this.snack.open('Deleted', 'OK', { duration: 2000 });
      this.load();
    });
  }
}