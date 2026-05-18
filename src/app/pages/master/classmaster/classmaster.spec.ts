import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Classmaster } from './classmaster';

describe('Classmaster', () => {
  let component: Classmaster;
  let fixture: ComponentFixture<Classmaster>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Classmaster],
    }).compileComponents();

    fixture = TestBed.createComponent(Classmaster);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
