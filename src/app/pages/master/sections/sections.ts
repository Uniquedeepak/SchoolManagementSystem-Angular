import { Component } from '@angular/core';
import { CrudColumn } from '../../../core/models/crud-column';
import { DynamicMasterCrud } from '../../../pages/dynamic-master-crud/dynamic-master-crud';


@Component({
  selector: 'app-sections',
  standalone: true,
  imports: [ DynamicMasterCrud],
  templateUrl: './sections.html',
  styleUrl: './sections.scss',
})
export class Sections {
  columns: CrudColumn[] = [
    {
      key: 'name',
      label: 'Section',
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
