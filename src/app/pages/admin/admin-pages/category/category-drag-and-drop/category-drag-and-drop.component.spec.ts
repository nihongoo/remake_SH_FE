import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryDragAndDropComponent } from './category-drag-and-drop.component';

describe('CategoryDragAndDropComponent', () => {
  let component: CategoryDragAndDropComponent;
  let fixture: ComponentFixture<CategoryDragAndDropComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryDragAndDropComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryDragAndDropComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
