import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaffOrderCardComponent } from './staff-order-card.component';

describe('StaffOrderCardComponent', () => {
  let component: StaffOrderCardComponent;
  let fixture: ComponentFixture<StaffOrderCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StaffOrderCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StaffOrderCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
