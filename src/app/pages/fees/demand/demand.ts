import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeeService, FeeDemandModel } from '../../../core/services/fee';

import { MatTableModule } from '@angular/material/table';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-demand',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  templateUrl: './demand.html'
})
export class Demand implements OnInit {

  dataSource = new MatTableDataSource<FeeDemandModel>([]);

  columns = [
    'studentName',
    'studentClass',
    'totalAmount',
    'concessionAmount',
    'lateFee',
    'netPayable',
    'isPaid',
    'dueDate'
  ];

  constructor(private service: FeeService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getDemand().subscribe(res => {
      this.dataSource.data = res ?? [];
    });
  }
}