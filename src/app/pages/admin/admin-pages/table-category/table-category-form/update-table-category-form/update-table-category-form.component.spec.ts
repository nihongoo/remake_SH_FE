import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateTableCategoryFormComponent } from './update-table-category-form.component';

describe('UpdateTableCategoryFormComponent', () => {
  let component: UpdateTableCategoryFormComponent;
  let fixture: ComponentFixture<UpdateTableCategoryFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateTableCategoryFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateTableCategoryFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
