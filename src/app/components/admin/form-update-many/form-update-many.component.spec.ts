import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormUpdateManyComponent } from './form-update-many.component';

describe('FormUpdateManyComponent', () => {
  let component: FormUpdateManyComponent;
  let fixture: ComponentFixture<FormUpdateManyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormUpdateManyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormUpdateManyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
