import { Component } from '@angular/core';
import { CrudColumn } from '../../../core/models/crud-column';
import { DynamicMasterCrud } from '../../dynamic-master-crud/dynamic-master-crud';

@Component({
  selector: 'app-fee-types',
standalone: true,
  imports: [ DynamicMasterCrud],
  templateUrl: './fee-types.html',
  styleUrl: './fee-types.scss',
})
export class FeeTypes {
  columns: CrudColumn[] = [

    {
      key: 'name',
      label: 'Fee Type',
      type: 'text'
    },

    {
      key: 'isOptional',
      label: 'Optional',
      type: 'boolean'
    }
  ];
}
