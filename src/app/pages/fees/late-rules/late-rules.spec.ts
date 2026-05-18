import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LateRules } from './late-rules';

describe('LateRules', () => {
  let component: LateRules;
  let fixture: ComponentFixture<LateRules>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LateRules],
    }).compileComponents();

    fixture = TestBed.createComponent(LateRules);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
