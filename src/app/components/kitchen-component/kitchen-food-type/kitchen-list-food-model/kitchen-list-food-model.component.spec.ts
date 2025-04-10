import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KitchenListFoodModelComponent } from './kitchen-list-food-model.component';

describe('KitchenListFoodModelComponent', () => {
  let component: KitchenListFoodModelComponent;
  let fixture: ComponentFixture<KitchenListFoodModelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KitchenListFoodModelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KitchenListFoodModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
