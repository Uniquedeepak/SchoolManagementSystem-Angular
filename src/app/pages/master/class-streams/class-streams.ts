import { Component } from '@angular/core';
import { CrudColumn } from '../../../core/models/crud-column';
import { DynamicMasterCrud } from '../../dynamic-master-crud/dynamic-master-crud';

@Component({
  selector: 'app-class-streams',
    standalone: true,
    imports: [ DynamicMasterCrud ],
  templateUrl: './class-streams.html',
  styleUrl: './class-streams.scss',
})
export class ClassStreams {
  columns: CrudColumn[] = [
      {
        key: 'name',
        label: 'Name',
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
