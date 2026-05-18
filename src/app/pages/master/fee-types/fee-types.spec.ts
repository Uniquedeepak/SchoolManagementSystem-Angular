import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeeTypes } from './fee-types';

describe('FeeTypes', () => {
  let component: FeeTypes;
  let fixture: ComponentFixture<FeeTypes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeeTypes],
    }).compileComponents();

    fixture = TestBed.createComponent(FeeTypes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
