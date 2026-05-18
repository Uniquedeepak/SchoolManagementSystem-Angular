import {
  Component,
  Inject,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { CommonModule } from '@angular/common';

import { forkJoin } from 'rxjs';

import { Student } from '../../core/services/student';
import { Class } from '../../core/services/class';

import {
  MasterService,
  LookupItem
} from '../../core/services/master';

import {
  Api,
  SessionModel
} from '../../core/services/api';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { MatDatepickerModule } from '@angular/material/datepicker';

import {
  MatNativeDateModule,
  provideNativeDateAdapter
} from '@angular/material/core';

import {
  Gender,
  StudentStatus,
  BloodGroup
} from '../../core/Enums/enums';

@Component({
  selector: 'app-studentform',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './studentform.html',
  styleUrls: ['./studentform.scss']
})
export class StudentForm implements OnInit {

  form!: FormGroup;

  classes: any[] = [];
  sessions: SessionModel[] = [];
  categoryList: LookupItem[] = [];
  transportRoutes: any[] = [];
  loading = false;

  selectedFile!: File;

  photoPreview: string | null = null;

  genderList = Object.values(Gender)
    .map(v => ({
      label: v,
      value: v
    }));

  statusList = Object.values(StudentStatus)
    .map(v => ({
      label: v,
      value: v
    }));

  bloodGroupList = Object.values(BloodGroup)
    .map(v => ({
      label: v,
      value: v
    }));

  constructor(
    private fb: FormBuilder,
    private studentService: Student,
    private classService: Class,
    private master: MasterService,
    private api: Api,
    private cdr: ChangeDetectorRef,
    public dialogRef: MatDialogRef<StudentForm>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.dialogRef.disableClose = true;
  }

  ngOnInit(): void {
    this.initForm();
    this.loadAllData();
  }

  initForm() {
    this.form = this.fb.group({
      id: [''],
      admissionNo: [''],
      firstName: ['', Validators.required],
      lastName: [''],
      dob: [null],
      gender: [null],
      bloodGroup: [null],
      nationality: [''],
      motherTongue: [''],
      cbseRegistrationNo: [''],
      rollNo: [''],
      apaarId: [''],
      aadhaarNo: [''],
      pan: [''],
      studentCategoryId: [null],
      religion: [''],
      caste: [''],
      fatherName: [''],
      fatherMobile: [''],
      motherName: [''],
      motherMobile: [''],
      emergencyContactNo: [''],
      addressLine1: [''],
      addressLine2: [''],
      city: [''],
      district: [''],
      state: [''],
      pincode: [''],

      classRoomId: [null, Validators.required],
      academicSessionId: [null],
      admissionDate: [null],
      previousSchool: [''],
      tcNumber: [''],
      tcDate: [null],
      status: [null],
      isActive: [true],
      hasTransport: [false],
      transportRouteId: [null],
      transportFee: [0]
    });
  }

  loadAllData() {
    forkJoin({
      classes: this.classService.getAll('classMasterId','desc'),
      sessions: this.api.getAll(),
      categories: this.master.getMaster('student-categories','DisplayOrder', 'asc'),
      transportRoutes: this.master.getMaster('transport-routes','displayOrder','asc')
    }).subscribe(res => {

      this.classes = res.classes || [];
      this.sessions = res.sessions || [];
      this.categoryList = res.categories || [];
      this.transportRoutes = (res.transportRoutes || []).map((x: any) => ({
                                id: x.id,
                                name: x.routeName,
                                monthlyCharge: x.monthlyCharge
                              }));
      this.patchForm();
      this.cdr.detectChanges();
    });
  }

  patchForm() {
    if (!this.data) return;
    this.form.patchValue({
      ...this.data,

      dob: this.data.dob
        ? new Date(this.data.dob)
        : null,

      admissionDate: this.data.admissionDate
        ? new Date(this.data.admissionDate)
        : null,

      tcDate: this.data.tcDate
        ? new Date(this.data.tcDate)
        : null
    });

    if (this.data.photoUrl) {
      this.photoPreview =
        this.studentService.getPhotoUrl(
          this.data.photoUrl
        );
    }
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    this.selectedFile = file;
    this.photoPreview =
      URL.createObjectURL(file);
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    const raw = this.form.getRawValue();
    const formData = new FormData();
    Object.keys(raw).forEach(key => {
      let value = raw[key];
       
      if (
        value === null ||
        value === undefined ||
        value === ''
      ) return;

      if (
        key === 'dob' ||
        key === 'admissionDate' ||
        key === 'tcDate'
      ) {
        value = new Date(value)
          .toISOString();
      }
      formData.append(key, value);
    });

    if (this.selectedFile) {
      formData.append(
        'photo',
        this.selectedFile
      );
    }

    const req = raw.id
      ? this.studentService.update(raw.id, formData)
      : this.studentService.create(formData);

    req.subscribe({
      next: () => {
        this.loading = false;
        this.dialogRef.close(true);
      },

      error: () => {
        this.loading = false;
      }
    });
  }

  close() {
    this.dialogRef.close();
  }
}