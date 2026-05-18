import { Component } from '@angular/core';
import { DynamicMasterCrud } from '../../dynamic-master-crud/dynamic-master-crud';
import { CrudColumn } from '../../../core/models/crud-column';

@Component({
  selector: 'app-classmaster',
    standalone: true,
    imports: [ DynamicMasterCrud ],
  templateUrl: './classmaster.html',
  styleUrl: './classmaster.scss',
})
export class Classmaster {
  columns: CrudColumn[] = [
        {
          key: 'name',
          label: 'Class',
          type: 'text'
        },
    
        {
          key: 'displayOrder',
          label: 'Display Order',
          type: 'number'
        },
    
        {
          key: 'isActive',
          label: 'Active',
          type: 'boolean'
        }
      ];
}
