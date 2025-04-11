import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KitchenFoodTypeComponent } from './kitchen-food-type.component';

describe('KitchenFoodTypeComponent', () => {
  let component: KitchenFoodTypeComponent;
  let fixture: ComponentFixture<KitchenFoodTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KitchenFoodTypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KitchenFoodTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
