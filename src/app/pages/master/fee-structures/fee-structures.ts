import { Component } from '@angular/core';
import { CrudColumn } from '../../../core/models/crud-column';
import { DynamicMasterCrud } from '../../dynamic-master-crud/dynamic-master-crud';

@Component({
  selector: 'app-fee-structures',
  standalone: true,
  imports: [ DynamicMasterCrud],
  templateUrl: './fee-structures.html',
  styleUrl: './fee-structures.scss',
})
export class FeeStructures {

  columns: CrudColumn[] = 
  [
    {
      key: 'classRoomId',
      label: 'Class Room',
      type: 'select',
      optionLabel: 'displayName',
      lookupEndpoint: 'class-rooms'
    },

    {
      key: 'feeTypeId',
      label: 'Fee Type',
      type: 'select',
      lookupEndpoint: 'fee-types'
    },

    {
      key: 'amount',
      label: 'Amount',
      type: 'number'
    },

    {
      key: 'feeFrequencyId',
      label: 'Fee Frequency',
      type: 'select',
      lookupEndpoint: 'fee-frequencies'
    },

    {
      key: 'isOptional',
      label: 'Is Optional',
      type: 'boolean'
    },

    {
      key: 'isRefundable',
      label: 'Is Refundable',
      type: 'boolean'
    },

    {
      key: 'isActive',
      label: 'Is Active',
      type: 'boolean'
    },

    {
      key: 'description',
      label: 'Description',
      type: 'textarea'
    }
  ];
}