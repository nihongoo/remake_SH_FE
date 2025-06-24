import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableUpdateManyComponent } from './table-update-many.component';

describe('TableUpdateManyComponent', () => {
  let component: TableUpdateManyComponent;
  let fixture: ComponentFixture<TableUpdateManyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableUpdateManyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableUpdateManyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
