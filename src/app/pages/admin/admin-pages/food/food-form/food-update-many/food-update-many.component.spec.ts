import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FoodUpdateManyComponent } from './food-update-many.component';

describe('FoodUpdateManyComponent', () => {
  let component: FoodUpdateManyComponent;
  let fixture: ComponentFixture<FoodUpdateManyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoodUpdateManyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FoodUpdateManyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
