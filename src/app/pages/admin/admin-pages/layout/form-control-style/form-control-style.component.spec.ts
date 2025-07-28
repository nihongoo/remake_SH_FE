import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormControlStyleComponent } from './form-control-style.component';

describe('FormControlStyleComponent', () => {
  let component: FormControlStyleComponent;
  let fixture: ComponentFixture<FormControlStyleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormControlStyleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormControlStyleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
