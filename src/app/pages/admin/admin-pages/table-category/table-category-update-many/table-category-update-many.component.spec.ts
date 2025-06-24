import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableCategoryUpdateManyComponent } from './table-category-update-many.component';

describe('TableCategoryUpdateManyComponent', () => {
  let component: TableCategoryUpdateManyComponent;
  let fixture: ComponentFixture<TableCategoryUpdateManyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableCategoryUpdateManyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableCategoryUpdateManyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
