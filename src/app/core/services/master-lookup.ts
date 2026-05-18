import { Injectable } from '@angular/core';
import { LookupItem } from './master';

@Injectable({
  providedIn: 'root',
})
export class MasterLookupService {

  // Generic resolver
  getName(list: LookupItem[], id: string | null | undefined): string {
    if (!id || !list?.length) return '';
    return list.find(x => x.id === id)?.name || '';
  }
}