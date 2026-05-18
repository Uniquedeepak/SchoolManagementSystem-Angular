import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransportRoutes } from './transport-routes';

describe('TransportRoutes', () => {
  let component: TransportRoutes;
  let fixture: ComponentFixture<TransportRoutes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransportRoutes],
    }).compileComponents();

    fixture = TestBed.createComponent(TransportRoutes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
