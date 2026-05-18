import {
  Component,
  Input,
  ViewChild,
  AfterViewInit
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  MatTableModule,
  MatTableDataSource
} from '@angular/material/table';

import {
  MatSort,
  MatSortModule,
  Sort
} from '@angular/material/sort';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';

import {
  MasterService
} from '../../core/services/master';

import {
  CrudColumn
} from '../../core/models/crud-column';

@Component({
  selector: 'app-dynamic-master-crud',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatSortModule,
    MatSelectModule
  ],
  templateUrl: './dynamic-master-crud.html',
  styleUrl: './dynamic-master-crud.scss'
})
export class DynamicMasterCrud
implements AfterViewInit {

  @Input() title = '';
  @Input() endpoint = '';
  @Input() columns: CrudColumn[] = [];
  @Input() defaultSortBy = '';
  @Input() defaultSortOrder = 'asc';

  dataSource = new MatTableDataSource<any>([]);

  displayedColumns: string[] = [];
  originalRow: any = null;
  sortBy = '';
  sortOrder = 'asc';

  @ViewChild(MatSort)
  sort!: MatSort;

  constructor(
    private service: MasterService
  ) {}

  ngOnInit() {

    this.sortBy = this.defaultSortBy;
    this.sortOrder = this.defaultSortOrder;
    this.displayedColumns = [

      ...this.columns
        .filter(x => !x.hidden)
        .map(x => x.key),

      'actions'
    ];

    this.loadLookups();
    this.load();
  }

  ngAfterViewInit() {}

  // ================= LOAD =================

  load() {

    this.service
      .getMaster(
        this.endpoint,
        this.sortBy,
        this.sortOrder
      )
      .subscribe(res => {

        this.dataSource.data = res || [];
      });
  }

  // ================= SORT =================

  onSort(sort: Sort) {

    if (!sort.active) {

      this.sortBy = '';

      this.sortOrder = 'asc';
    }
    else {

      this.sortBy = sort.active;

      this.sortOrder =
        sort.direction || 'asc';
    }

    this.load();
  }

  // ================= LOOKUPS =================

  loadLookups() {

    this.columns.forEach(col => {

      if (
        col.type === 'select' &&
        col.lookupEndpoint
      ) {

        this.service
          .getMaster(col.lookupEndpoint)
          .subscribe(res => {

            col.options = res || [];
          });
      }
    });
  }

  reload() {

    this.load();
  }

  // ================= DISPLAY =================

  getDisplayValue(
    row: any,
    col: CrudColumn
  ): any {

    if (col.type !== 'select') {

      return row[col.key];
    }

    const option = col.options?.find(
      x =>
        x[col.optionValue || 'id']
        === row[col.key]
    );

    return option?.[
      col.optionLabel || 'name'
    ] || '';
  }

  getOptionLabel(
    option: any,
    col: CrudColumn
  ) {

    return option[
      col.optionLabel || 'name'
    ];
  }

  // ================= ADD =================

  add() {

    const row: any = {

      isActive: true,

      isNew: true,

      _editing: true
    };

    this.columns.forEach(col => {

      row[col.key] =

        col.type === 'boolean'
          ? true
          : null;
    });

    this.dataSource.data = [

      row,

      ...this.dataSource.data
    ];
  }

  // ================= EDIT =================

  edit(row: any) {

    this.dataSource.data
      .forEach(r => r._editing = false);

    this.originalRow = { ...row };

    row._editing = true;
  }

  cancel(row: any) {

    if (row.isNew) {

      this.dataSource.data =

        this.dataSource.data
          .filter(x => x !== row);
    }
    else {

      Object.assign(
        row,
        this.originalRow
      );

      row._editing = false;
    }
  }

  // ================= SAVE =================

  save(row: any) {

    const payload: any = {};

    this.columns.forEach(col => {

      payload[col.key] =
        row[col.key];
    });

    const req = row.isNew

      ? this.service.createMaster(
          this.endpoint,
          payload
        )

      : this.service.updateMaster(
          this.endpoint,
          row.id,
          payload
        );

    req.subscribe(() => {

      this.load();
    });
  }

  // ================= DELETE =================

  delete(id: string) {

    if (!confirm(
      'Delete this record?'
    )) {

      return;
    }

    this.service
      .deleteMaster(
        this.endpoint,
        id
      )
      .subscribe({

        next: () => {

          this.reload();
        },

        error: err => {

          console.error(err);
        }
      });
  }

  // ================= FILTER =================

  applyFilter(event: Event) {

    const value =

      (event.target as HTMLInputElement)
      .value;

    this.dataSource.filter =

      value
        .trim()
        .toLowerCase();
  }
}