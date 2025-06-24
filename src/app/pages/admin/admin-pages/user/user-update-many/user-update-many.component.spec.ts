import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserUpdateManyComponent } from './user-update-many.component';

describe('UserUpdateManyComponent', () => {
  let component: UserUpdateManyComponent;
  let fixture: ComponentFixture<UserUpdateManyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserUpdateManyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserUpdateManyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
