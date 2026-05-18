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

import { MatDialog } from '@angular/material/dialog';

import {
  MatSort,
  MatSortModule
} from '@angular/material/sort';

import {
  MatPaginator,
  MatPaginatorModule
} from '@angular/material/paginator';

import { MatFormFieldModule } from '@angular/material/form-field';

import { MatInputModule } from '@angular/material/input';

import {
  BehaviorSubject,
  switchMap
} from 'rxjs';

import { Student } from '../../core/services/student';

import { StudentListModel } from '../../core/models/studentListModel';

import { StudentForm } from '../studentform/studentform';

import { StudentStatus } from '../../core/Enums/enums';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatSortModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './students.html',
  styleUrls: ['./students.scss']
})
export class Students implements AfterViewInit {

  displayedColumns: string[] = [
    'photoUrl',
    'admissionNo',
    'fullName',
    'className',
    'sectionName',
    'academicSessionName',
    'status',
    'actions'
  ];

  filterValues = {
    fullName: '',
    admissionNo: '',
    className: '',
    sectionName: ''
  };

  dataSource =
    new MatTableDataSource<StudentListModel>([]);

  @ViewChild(MatSort)
  sort!: MatSort;

  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  statusMap: Record<string, string> = {};

  private refresh$ =
    new BehaviorSubject<void>(undefined);

  students$ = this.refresh$.pipe(
    switchMap(() => this.service.getAll())
  );

  constructor(
    private service: Student,
    private dialog: MatDialog
  ) {
    this.buildStatusMap();
    this.bindStudents();
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  applyColumnFilter(
    column: string,
    event: Event
  ): void {

    const value =
      (event.target as HTMLInputElement).value;

    this.filterValues[column as keyof typeof this.filterValues] =
      value.trim().toLowerCase();

    this.dataSource.filter =
      JSON.stringify(this.filterValues);
  }

  private bindStudents(): void {

    this.students$.subscribe(data => {

      this.dataSource.data = data || [];

      this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;

      this.dataSource.filterPredicate =
      (
        student: StudentListModel,
        filter: string
      ): boolean => {

        const searchTerms =
          JSON.parse(filter);

        return (

          student.fullName
            ?.toLowerCase()
            .includes(searchTerms.fullName)

          &&

          student.admissionNo
            ?.toLowerCase()
            .includes(searchTerms.admissionNo)

          &&

          student.className
            ?.toLowerCase()
            .includes(searchTerms.className)

          &&

          student.sectionName
            ?.toLowerCase()
            .includes(searchTerms.sectionName)
        );
      };
    });
  }

  private buildStatusMap(): void {

    Object.values(StudentStatus)
      .forEach(x => {
        this.statusMap[x] = x;
      });
  }

  applyFilter(event: Event): void {

    const value =
      (event.target as HTMLInputElement).value;

    this.dataSource.filter =
      value.trim().toLowerCase();
  }

  getPhotoUrl(path?: string | null): string {

    if (!path) {
      return 'assets/default-user.png';
    }

    return this.service.getPhotoUrl(path);
  }

  add(): void {

    const dialogRef =
      this.dialog.open(StudentForm, {
        width: '1000px',
        maxWidth: '95vw',
        height: '90vh',
        data: null
      });

    dialogRef.afterClosed()
      .subscribe(result => {

        if (result) {
          this.reload();
        }
      });
  }

  edit(student: StudentListModel): void {

    this.service.getById(student.id)
      .subscribe(fullStudent => {

        const dialogRef =
          this.dialog.open(StudentForm, {
            width: '1000px',
            maxWidth: '95vw',
            height: '90vh',
            data: fullStudent
          });

        dialogRef.afterClosed()
          .subscribe(result => {

            if (result) {
              this.reload();
            }
          });
      });
  }

  delete(id: string): void {

    if (!confirm('Delete this student?')) {
      return;
    }

    this.service.delete(id)
      .subscribe({
        next: () => this.reload(),
        error: err => console.error(err)
      });
  }

  reload(): void {
    this.refresh$.next();
  }
}