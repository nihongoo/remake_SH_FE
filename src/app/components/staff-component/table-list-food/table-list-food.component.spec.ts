import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableListFoodComponent } from './table-list-food.component';

describe('TableListFoodComponent', () => {
  let component: TableListFoodComponent;
  let fixture: ComponentFixture<TableListFoodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableListFoodComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableListFoodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
