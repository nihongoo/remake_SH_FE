import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaffCardFunctionComponent } from './staff-card-function.component';

describe('StaffCardFunctionComponent', () => {
  let component: StaffCardFunctionComponent;
  let fixture: ComponentFixture<StaffCardFunctionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StaffCardFunctionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StaffCardFunctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
