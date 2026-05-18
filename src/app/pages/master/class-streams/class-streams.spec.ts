import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassStreams } from './class-streams';

describe('ClassStreams', () => {
  let component: ClassStreams;
  let fixture: ComponentFixture<ClassStreams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClassStreams],
    }).compileComponents();

    fixture = TestBed.createComponent(ClassStreams);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
