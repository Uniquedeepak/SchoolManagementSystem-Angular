import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  FormsModule
} from '@angular/forms';

import { forkJoin } from 'rxjs';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import {
  MatSnackBarModule,
  MatSnackBar
} from '@angular/material/snack-bar';

import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

import { Class } from '../../../core/services/class';
import { Student } from '../../../core/services/student';
import { FeeService } from '../../../core/services/fee';

import { StudentModel } from '../../../core/models/student';

@Component({
  selector: 'app-collect',
  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,

    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule,
    MatCheckboxModule,
    MatCardModule,
    MatInputModule,
    MatIconModule,
    MatDividerModule
  ],

  templateUrl: './collect.html',
  styleUrl: './collect.scss'
})
export class Collect implements OnInit {

  form!: FormGroup;

  loading = false;

  classes: any[] = [];

  students: StudentModel[] = [];

  selectedStudent: any = null;

  feeDemands: any[] = [];

  selectedDemands: any[] = [];

  expandedDemandId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private classService: Class,
    private studentService: Student,
    private feeService: FeeService,
    private snack: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.form = this.fb.group({
      classRoomId: [null],
      studentId: [null]
    });

    this.loadInitialData();
  }

  loadInitialData() {

    forkJoin({
      classes: this.classService.getAll()
    }).subscribe({

      next: (res: any) => {

        this.classes = res.classes || [];
      }
    });
  }

  // ================= CLASS =================

  onClassChange() {

    const classRoomId =
      this.form.value.classRoomId;

    this.students = [];

    this.selectedStudent = null;

    this.feeDemands = [];

    this.selectedDemands = [];

    this.form.patchValue({
      studentId: null
    });

    if (!classRoomId) return;

    this.studentService
      .getByClassRoom(classRoomId)
      .subscribe({

        next: (res: any) => {

          this.students = res || [];
        }
      });
  }

  // ================= STUDENT =================

  onStudentChange() {

    const studentId =
      this.form.value.studentId;

    if (!studentId) return;

    const student =
      this.students.find(
        x => x.id === studentId
      );

    if (!student) return;

    this.selectedStudent = student;

    this.loadFeeDemands(student.id);
  }

  // ================= FEES =================

  loadFeeDemands(studentId: string) {

    this.feeDemands = [];

    this.selectedDemands = [];

    this.feeService
      .getFeeDemands(studentId)
      .subscribe({

        next: (res: any[]) => {

          this.feeDemands =
            (res || []).map((x: any) => {

              return {

                ...x,

                month:
                  new Date(x.month),

                dueDate:
                  new Date(x.dueDate),

                totalAmount:
                  Number(x.totalAmount),

                concessionAmount:
                  Number(x.concessionAmount),

                lateFee:
                  Number(x.lateFee),

                netPayable:
                  Number(x.netPayable),

                payAmount:
                  Number(x.netPayable),

                isPaid: Boolean(x.isPaid),

                selected: false,

                expanded: false
              };
            });

          this.cdr.detectChanges();
        },

        error: () => {

          this.snack.open(
            'Failed to load fee demands',
            'OK',
            { duration: 3000 }
          );
        }
      });
  }

  // ================= SELECT =================

  toggleDemand(
    demand: any,
    checked: boolean
  ) {

    demand.selected = checked;

    if (checked) {

      const exists =
        this.selectedDemands.some(
          x => x.id === demand.id
        );

      if (!exists) {

        this.selectedDemands.push(demand);
      }

    } else {

      this.selectedDemands =
        this.selectedDemands.filter(
          x => x.id !== demand.id
        );
    }
  }

  // ================= FULL =================

  fullPayment(demand: any) {

    demand.payAmount =
      Number(demand.netPayable);

    demand.selected = true;

    const exists =
      this.selectedDemands.some(
        x => x.id === demand.id
      );

    if (!exists) {

      this.selectedDemands.push(demand);
    }

    this.cdr.detectChanges();
  }

  // ================= DETAILS =================

  toggleDetails(demand: any) {

    if (
      this.expandedDemandId === demand.id
    ) {

      this.expandedDemandId = null;

    } else {

      this.expandedDemandId =
        demand.id;
    }
  }

  // ================= TOTAL =================

  get totalAmount(): number {

    return this.selectedDemands.reduce(

      (sum, x) =>

        sum + Number(x.payAmount || 0),

      0
    );
  }

  // ================= SUBMIT =================

  submitFees() {

    if (!this.selectedDemands.length) {

      this.snack.open(
        'Please select fees',
        'OK',
        { duration: 3000 }
      );

      return;
    }

    const payload = {

      studentId:
        this.selectedStudent.id,

      demandIds:
        this.selectedDemands.map(
          x => x.id
        ),

      paymentMode: 'Cash'
    };

    this.loading = true;

    this.feeService
      .collect(payload)
      .subscribe({

        next: (res: any) => {

          this.loading = false;

          this.snack.open(
            'Fee collected successfully',
            'OK',
            { duration: 3000 }
          );

          window.open(
            this.feeService.getReceiptUrl(
              res.receiptId
            ),
            '_blank'
          );

          this.loadFeeDemands(
            this.selectedStudent.id
          );
        },

        error: () => {

          this.loading = false;

          this.snack.open(
            'Payment failed',
            'OK',
            { duration: 3000 }
          );
        }
      });
  }
}