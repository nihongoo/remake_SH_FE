import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderPrefixFormAddComponent } from './order-prefix-form-add.component';

describe('OrderPrefixFormAddComponent', () => {
  let component: OrderPrefixFormAddComponent;
  let fixture: ComponentFixture<OrderPrefixFormAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderPrefixFormAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderPrefixFormAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
