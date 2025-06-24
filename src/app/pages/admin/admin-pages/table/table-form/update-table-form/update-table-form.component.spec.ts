import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateTableFormComponent } from './update-table-form.component';

describe('UpdateTableFormComponent', () => {
  let component: UpdateTableFormComponent;
  let fixture: ComponentFixture<UpdateTableFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateTableFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateTableFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
