import {
  Component,
  ViewChild,
  AfterViewInit
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  MatTableModule,
  MatTableDataSource
} from '@angular/material/table';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import {
  MatSort,
  MatSortModule
} from '@angular/material/sort';

import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { forkJoin } from 'rxjs';

import {
  Class,
  ClassModel
} from '../../core/services/class';

import {
  Api,
  SessionModel
} from '../../core/services/api';

import {
  MasterService,
  LookupItem
} from '../../core/services/master';

@Component({
  selector: 'app-classes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSortModule,
    MatSelectModule
  ],
  templateUrl: './classes.html',
  styleUrl: './classes.scss',
})
export class Classes implements AfterViewInit {

  displayedColumns: string[] = [
    'class',
    'section',
    'stream',
    'capacity',
    'session',
    'active',
    'actions'
  ];

  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatSort) sort!: MatSort;

  sessions: SessionModel[] = [];

  editingId: string | null = null;

  originalRow: any = null;

  sectionList: LookupItem[] = [];
  streamList: LookupItem[] = [];
  classList: LookupItem[] = [];

  classMap: Record<string, string> = {};
  sectionMap: Record<string, string> = {};
  streamMap: Record<string, string> = {};
  sessionMap: Record<string, string> = {};

  constructor(
    private service: Class,
    private sessionService: Api,
    private master: MasterService
  ) {
    this.loadAll();
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  loadAll() {
    forkJoin({
      rows: this.service.getAll('classMasterId','desc'),
      sessions: this.sessionService.getAll(),
      sections: this.master.getMaster('sections','displayOrder','asc'),
      streams: this.master.getMaster('class-streams','displayOrder','asc'),
      classes: this.master.getMaster('classmaster','displayOrder','asc')
    }).subscribe(res => {

      this.sessions = res.sessions ?? [];

      this.sessionMap = {};
      this.sessions.forEach(x => {
        if (x.id) {
          this.sessionMap[x.id] = x.name;
        }
      });

      this.sectionList = res.sections;
      this.sectionMap = {};
      res.sections.forEach(x => {
        this.sectionMap[x.id] = x.name;
      });

      this.streamList = res.streams;
      this.streamMap = {};
      res.streams.forEach(x => {
        this.streamMap[x.id] = x.name;
      });

      this.classList = res.classes.sort(
        (a, b) => a.displayOrder - b.displayOrder
      );

      this.classMap = {};

      this.classList.forEach(x => {
        this.classMap[x.id] = x.name;
      });

      this.dataSource.data = (res.rows ?? []).map((x: any) => ({
        ...x,
        className: this.classMap[x.classMasterId] || '',
        sectionName: this.sectionMap[x.sectionId] || '',
        streamName: this.streamMap[x.streamId] || '',
        academicSessionName:
          this.sessionMap[x.academicSessionId] || ''
      }));
    });
  }

  reload() {
    this.loadAll();
  }

  add() {
    const row: any = {
      id: null,
      classMasterId: null,
      className: '',
      sectionId: null,
      sectionName: '',
      streamId: null,
      streamName: '',
      academicSessionId: null,
      academicSessionName: '',
      displayName: '',
      capacity: 0,
      isActive: true,
      isNew: true,
      _editing: true
    };

    this.dataSource.data = [
      row,
      ...this.dataSource.data
    ];

    this.editingId = 'NEW';
  }

  edit(row: any) {
    this.editingId = row.id;
    this.originalRow = { ...row };
    row._editing = true;
  }

  cancel(row: any) {
    if (row.isNew) {
      this.dataSource.data =
        this.dataSource.data.filter(x => x !== row);
    } else {
      Object.assign(row, this.originalRow);
      row._editing = false;
    }

    this.editingId = null;
  }

  save(row: any) {
    const payload: any = {

      classMasterId: row.classMasterId,
      className:
        this.classMap[row.classMasterId] || '',

      sectionId: row.sectionId,
      sectionName:
        this.sectionMap[row.sectionId] || '',

      streamId: row.streamId,
      streamName:
        this.streamMap[row.streamId] || '',

      academicSessionId: row.academicSessionId,
      academicSessionName:
        this.sessionMap[row.academicSessionId] || '',

      displayName:
        `${this.classMap[row.classMasterId] || ''} - ${this.sectionMap[row.sectionId] || ''} [${this.streamMap[row.streamId] || ''}]`,

      capacity: row.capacity,

      isActive: row.isActive
    };

    if (!row.isNew) {
      payload.id = row.id;
    }

    const req = row.isNew
      ? this.service.create(payload)
      : this.service.update(row.id, payload);

    req.subscribe(() => {
      this.editingId = null;
      this.reload();
    });
  }

  delete(id: string) {
    if (!confirm('Delete this class?')) {
      return;
    }

    this.service
      .delete(id)
      .subscribe(() => this.reload());
  }

  applyFilter(event: Event) {

    const value =
      (event.target as HTMLInputElement).value;

    this.dataSource.filter =
      value.trim().toLowerCase();
  }
}