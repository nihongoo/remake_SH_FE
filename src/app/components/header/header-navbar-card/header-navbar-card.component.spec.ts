import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderNavbarCardComponent } from './header-navbar-card.component';

describe('HeaderNavbarCardComponent', () => {
  let component: HeaderNavbarCardComponent;
  let fixture: ComponentFixture<HeaderNavbarCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderNavbarCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderNavbarCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
