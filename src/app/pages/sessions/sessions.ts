import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { FormsModule } from '@angular/forms';

import { Api, SessionModel } from '../../core/services/api';

@Component({
  selector: 'app-sessions',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSortModule
  ],
  templateUrl: './sessions.html',
  styleUrl: './sessions.scss',
})
export class Sessions implements AfterViewInit {

  displayedColumns: string[] = [
    'name',
    'startDate',
    'endDate',
    'isActive',
    'actions'
  ];

  dataSource = new MatTableDataSource<SessionModel>([]);
  @ViewChild(MatSort) sort!: MatSort;

  editingId: string | null = null;
  originalRow: any = null;

  constructor(private service: Api) {
    this.reload();
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  // ================= LOAD =================
  reload() {
    this.service.getAll().subscribe(res => {
      this.dataSource.data = res || [];
    });
  }

  // ================= ADD =================
  add() {
    const row: SessionModel & any = {
      id: null,
      name: '',
      startDate: '',
      endDate: '',
      isActive: true,
      isNew: true,
      _editing: true
    };

    this.dataSource.data = [row, ...this.dataSource.data];
    this.editingId = 'NEW';
  }

  // ================= EDIT =================
  edit(row: any) {
    this.editingId = row.id;
    this.originalRow = { ...row };
    row._editing = true;
  }

  // ================= CANCEL =================
  cancel(row: any) {
    if (row.isNew) {
      this.dataSource.data = this.dataSource.data.filter(x => x !== row);
    } else {
      Object.assign(row, this.originalRow);
      row._editing = false;
    }

    this.editingId = null;
  }

  // ================= SAVE =================
  save(row: any) {

    const payload: SessionModel = {
      name: row.name,
      startDate: row.startDate,
      endDate: row.endDate,
      isActive: row.isActive
    };

    const req = row.isNew
      ? this.service.create(payload)
      : this.service.update(row.id, payload);

    req.subscribe(() => {
      this.editingId = null;
      this.reload();
    });
  }

  // ================= DELETE =================
  delete(id: string) {
    if (!confirm('Delete this session?')) return;
    this.service.delete(id).subscribe(() => this.reload());
  }

  activate(id: string) {
    this.service.activate(id).subscribe(() => {
      this.reload();
    });
  }

  // ================= FILTER =================
  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
  }
}