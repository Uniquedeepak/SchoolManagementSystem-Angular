import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeeFrequencies } from './fee-frequencies';

describe('FeeFrequencies', () => {
  let component: FeeFrequencies;
  let fixture: ComponentFixture<FeeFrequencies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeeFrequencies],
    }).compileComponents();

    fixture = TestBed.createComponent(FeeFrequencies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
