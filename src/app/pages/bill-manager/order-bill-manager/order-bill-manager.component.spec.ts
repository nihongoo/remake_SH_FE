import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderBillManagerComponent } from './order-bill-manager.component';

describe('OrderBillManagerComponent', () => {
  let component: OrderBillManagerComponent;
  let fixture: ComponentFixture<OrderBillManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderBillManagerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderBillManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
