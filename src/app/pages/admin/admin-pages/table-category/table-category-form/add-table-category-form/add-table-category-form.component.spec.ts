import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTableCategoryFormComponent } from './add-table-category-form.component';

describe('AddTableCategoryFormComponent', () => {
  let component: AddTableCategoryFormComponent;
  let fixture: ComponentFixture<AddTableCategoryFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddTableCategoryFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddTableCategoryFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
