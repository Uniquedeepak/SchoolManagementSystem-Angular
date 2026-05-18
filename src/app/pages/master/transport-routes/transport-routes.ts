import { Component } from '@angular/core';
import { CrudColumn } from '../../../core/models/crud-column';
import { DynamicMasterCrud } from '../../dynamic-master-crud/dynamic-master-crud';

@Component({
  selector: 'app-transport-routes',
    standalone: true,
    imports: [ DynamicMasterCrud ],
  templateUrl: './transport-routes.html',
  styleUrl: './transport-routes.scss',
})
export class TransportRoutes {
  columns: CrudColumn[] = [
      {
        key: 'routeName',
        label: 'Route Name',
        type: 'text'
      },
  
      {
        key: 'monthlyCharge',
        label: 'Monthly Charge',
        type: 'number'
      }
    ];
}
