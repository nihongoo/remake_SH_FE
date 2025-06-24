import { ChangeDetectionStrategy, Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { Subject, takeUntil } from 'rxjs';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';

@Component({
  selector: 'app-date-picker',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatDatepickerModule,
    FormsModule,
    ReactiveFormsModule,
    NzDatePickerModule,
    NzToolTipModule
  ],
  providers: [provideNativeDateAdapter()],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './date-picker.component.html',
  styleUrl: './date-picker.component.scss'
})
export class DatePickerComponent implements OnInit, OnDestroy {
  @Output() selectDateValue = new EventEmitter();
  private destroy$ = new Subject<void>();
  date = null;
  // readonly range = new FormGroup({
  //   start: new FormControl<Date | null>(null),
  //   end: new FormControl<Date | null>(null),
  // });
  ngOnInit(): void {
    // this.range.valueChanges
    //   .pipe(takeUntil(this.destroy$))
    //   .subscribe(val => {
    //     if (val.start && val.end) {
    //       this.selectDate();
    //     }
    //   })
  }
  reset() {
    this.selectDateValue.emit({
      start: null,
      end: null
    })
  }
  selectDate($event: any) {
    this.selectDateValue.emit({
      start: $event[0],
      end: $event[1]
    })
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
