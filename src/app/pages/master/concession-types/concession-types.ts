import { Component } from '@angular/core';
import { CrudColumn } from '../../../core/models/crud-column';
import { DynamicMasterCrud } from '../../dynamic-master-crud/dynamic-master-crud';

@Component({
  selector: 'app-concession-types',
    standalone: true,
    imports: [ DynamicMasterCrud ],
  templateUrl: './concession-types.html',
  styleUrl: './concession-types.scss',
})
export class ConcessionTypes {
  columns: CrudColumn[] = [
      {
        key: 'name',
        label: 'Name',
        type: 'text'
      },
  
      {
        key: 'percentage',
        label: 'Percentage',
        type: 'number'
      },
  
      {
        key: 'isActive',
        label: 'Active',
        type: 'boolean'
      }
    ];
}
