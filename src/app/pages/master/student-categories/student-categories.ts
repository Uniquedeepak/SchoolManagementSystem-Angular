import { Component } from '@angular/core';
import { CrudColumn } from '../../../core/models/crud-column';
import { DynamicMasterCrud } from '../../dynamic-master-crud/dynamic-master-crud';

@Component({
  selector: 'app-student-categories',
    standalone: true,
    imports: [ DynamicMasterCrud ],
  templateUrl: './student-categories.html',
  styleUrl: './student-categories.scss',
})
export class StudentCategories {
  columns: CrudColumn[] = [
      {
        key: 'name',
        label: 'Name',
        type: 'text'
      },
  
      {
        key: 'discountPercentage',
        label: 'Discount Percentage',
        type: 'number'
      },
  
      {
        key: 'isActive',
        label: 'Active',
        type: 'boolean'
      }
    ];
}
