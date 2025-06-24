import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableCategoryDetailComponent } from './table-category-detail.component';

describe('TableCategoryDetailComponent', () => {
  let component: TableCategoryDetailComponent;
  let fixture: ComponentFixture<TableCategoryDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableCategoryDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableCategoryDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
