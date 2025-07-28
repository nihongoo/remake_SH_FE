import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderCashierComponent } from './order-cashier.component';

describe('OrderCashierComponent', () => {
  let component: OrderCashierComponent;
  let fixture: ComponentFixture<OrderCashierComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderCashierComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderCashierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
