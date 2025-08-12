import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServingOrderComponent } from './serving-order.component';

describe('ServingOrderComponent', () => {
  let component: ServingOrderComponent;
  let fixture: ComponentFixture<ServingOrderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServingOrderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServingOrderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
