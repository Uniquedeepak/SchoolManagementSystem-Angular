import { Component } from '@angular/core';
import { CrudColumn } from '../../../core/models/crud-column';
import { DynamicMasterCrud } from '../../dynamic-master-crud/dynamic-master-crud';

@Component({
  selector: 'app-fee-frequencies',
  standalone: true,
    imports: [ DynamicMasterCrud],
  templateUrl: './fee-frequencies.html',
  styleUrl: './fee-frequencies.scss',
})
export class FeeFrequencies {
  columns: CrudColumn[] = [

    {
      key: 'name',
      label: 'Frequency',
      type: 'text'
    },

    {
      key: 'monthsInterval',
      label: 'Months',
      type: 'number'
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
