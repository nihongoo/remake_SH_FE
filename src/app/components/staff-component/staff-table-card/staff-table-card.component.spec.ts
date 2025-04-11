import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaffTableCardComponent } from './staff-table-card.component';

describe('StaffTableCardComponent', () => {
  let component: StaffTableCardComponent;
  let fixture: ComponentFixture<StaffTableCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StaffTableCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StaffTableCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
