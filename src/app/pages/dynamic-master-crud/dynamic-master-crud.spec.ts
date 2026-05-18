import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicMasterCrud } from './dynamic-master-crud';

describe('DynamicMasterCrud', () => {
  let component: DynamicMasterCrud;
  let fixture: ComponentFixture<DynamicMasterCrud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicMasterCrud],
    }).compileComponents();

    fixture = TestBed.createComponent(DynamicMasterCrud);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
