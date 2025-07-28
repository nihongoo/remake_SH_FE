import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageOrderPrefixComponent } from './manage-order-prefix.component';

describe('ManageOrderPrefixComponent', () => {
  let component: ManageOrderPrefixComponent;
  let fixture: ComponentFixture<ManageOrderPrefixComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageOrderPrefixComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageOrderPrefixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
