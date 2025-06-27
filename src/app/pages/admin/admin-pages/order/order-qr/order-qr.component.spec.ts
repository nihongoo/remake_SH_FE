import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderQrComponent } from './order-qr.component';

describe('OrderQrComponent', () => {
  let component: OrderQrComponent;
  let fixture: ComponentFixture<OrderQrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderQrComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderQrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
