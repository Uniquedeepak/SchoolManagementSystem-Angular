import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';

import { FeeService } from '../../../core/services/fee';
import { Class } from '../../../core/services/class';
// import { FeeFrequency } from '../../../core/Enums/enums';

@Component({
  selector: 'app-setup',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTabsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatToolbarModule
  ],
  templateUrl: './setup.html',
  styleUrl: './setup.scss'
})
export class Setup implements OnInit {

  classes: any[] = [];
  feeTypes: any[] = [];

  feeTypeData = new MatTableDataSource<any>([]);
  structureData = new MatTableDataSource<any>([]);

  editingRowId: string | null = null;

  feeTypeColumns = ['name', 'actions'];
  structureColumns = ['class', 'feeType', 'amount', 'frequency','months', 'actions'];

  // feeFrequencyList = Object.keys(FeeFrequency)
  //     .filter(k => isNaN(Number(k)))
  //     .map(k => ({ label: k, value: (FeeFrequency as any)[k] }));

  constructor(
    private service: FeeService,
    private classService: Class
  ) {}

  ngOnInit() {
    this.loadAll();
  }

  // ================= LOAD =================
  loadAll() {
    this.classService.getAll().subscribe(res => this.classes = res || []);

    this.service.getFeeTypes().subscribe(res => {
      this.feeTypes = res || [];
      this.feeTypeData.data = res || [];
    });

    this.service.getStructures().subscribe(res => {
      this.structureData.data = res || [];
    });
  }

  // ================= ADD ROW =================
  addFeeType() {
    this.feeTypeData.data = [
      { id: null, name: '', isNew: true },
      ...this.feeTypeData.data
    ];
  }

  addStructure() {
    this.structureData.data = [
      {
        id: null,
        classId: '',
        feeTypeId: '',
        amount: null,
        frequency: '',
        isNew: true
      },
      ...this.structureData.data
    ];
  }

  // ================= EDIT =================
  edit(row: any) {
    this.editingRowId = row.id;
  }

  cancel() {
    this.editingRowId = null;
    this.loadAll();
  }

  // ================= SAVE FEE TYPE =================
  saveFeeType(row: any) {

    const payload = {
      id: row.id ?? '00000000-0000-0000-0000-000000000000',
      name: row.name,
      isOptional: row.isOptional ?? false
    };

    const req = row.isNew
      ? this.service.createFeeType(payload)
      : this.service.updateFeeType(row.id, payload);

    req.subscribe(() => {
      this.editingRowId = null;
      this.loadAll();
    });
  }

  // ================= SAVE STRUCTURE =================
  saveStructure(row: any) {

    const payload = {
      id: row.id ?? '00000000-0000-0000-0000-000000000000',
      classId: row.classId,
      feeTypeId: row.feeTypeId,
      amount: Number(row.amount),
      frequency: row.frequency
    };

    const req = row.isNew
      ? this.service.createStructure(payload)
      : this.service.updateStructure(row.id, payload);

    req.subscribe(() => {
      this.editingRowId = null;
      this.loadAll();
    });
  }

  // ================= DELETE =================
  deleteFeeType(row: any) {
    if (row.isNew) {
      this.feeTypeData.data = this.feeTypeData.data.filter(r => r !== row);
      return;
    }

    this.service.deleteFeeType(row.id).subscribe(() => this.loadAll());
  }

  deleteStructure(row: any) {
    if (row.isNew) {
      this.structureData.data = this.structureData.data.filter(r => r !== row);
      return;
    }

    this.service.deleteStructure(row.id).subscribe(() => this.loadAll());
  }

  // ================= LOOKUPS (FIX BLANK ISSUE) =================
  getFeeTypeName(id: string) {
    return this.feeTypes.find(f => f.id === id)?.name || '';
  }

  getClassName(id: string) {
    return this.classes.find(c => c.id === id)?.name || '';
  }

  
}