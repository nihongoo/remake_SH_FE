import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableCategoryDataComponent } from './table-category-data.component';

describe('TableCategoryDataComponent', () => {
  let component: TableCategoryDataComponent;
  let fixture: ComponentFixture<TableCategoryDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableCategoryDataComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableCategoryDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
