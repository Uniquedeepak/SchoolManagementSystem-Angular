export interface CrudColumn {

  key: string;

  label: string;

  type:
    | 'text'
    | 'number'
    | 'boolean'
    | 'select'
    | 'textarea';

  editable?: boolean;

  hidden?: boolean;

  required?: boolean;

  lookupEndpoint?: string;

  options?: any[];

  optionLabel?: string;

  optionValue?: string;
  
}