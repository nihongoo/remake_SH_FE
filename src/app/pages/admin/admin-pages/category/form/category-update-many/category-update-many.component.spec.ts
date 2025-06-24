import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryUpdateManyComponent } from './category-update-many.component';

describe('CategoryUpdateManyComponent', () => {
  let component: CategoryUpdateManyComponent;
  let fixture: ComponentFixture<CategoryUpdateManyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryUpdateManyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryUpdateManyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
