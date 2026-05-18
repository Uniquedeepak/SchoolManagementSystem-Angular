import { Component } from '@angular/core';
import { CrudColumn } from '../../../core/models/crud-column';
import { DynamicMasterCrud } from '../../dynamic-master-crud/dynamic-master-crud';

@Component({
  selector: 'app-app-settings',
  standalone: true,
  imports: [ DynamicMasterCrud ],
  templateUrl: './app-settings.html',
  styleUrl: './app-settings.scss',
})
export class AppSettings {
  columns: CrudColumn[] = [

    {
      key: 'key',
      label: 'Key',
      type: 'text'
    },

    {
      key: 'value',
      label: 'Value',
      type: 'text'
    },

    {
      key: 'description',
      label: 'Description',
      type: 'textarea'
    },

    {
      key: 'isActive',
      label: 'Active',
      type: 'boolean'
    }
  ];
}
