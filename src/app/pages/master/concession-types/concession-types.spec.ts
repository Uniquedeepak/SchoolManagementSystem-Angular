import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConcessionTypes } from './concession-types';

describe('ConcessionTypes', () => {
  let component: ConcessionTypes;
  let fixture: ComponentFixture<ConcessionTypes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConcessionTypes],
    }).compileComponents();

    fixture = TestBed.createComponent(ConcessionTypes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
