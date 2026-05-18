import { TestBed } from '@angular/core/testing';

import { MasterLookup } from './master-lookup';

describe('MasterLookup', () => {
  let service: MasterLookup;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MasterLookup);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
