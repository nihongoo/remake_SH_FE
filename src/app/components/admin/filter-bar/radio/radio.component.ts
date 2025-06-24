import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';

@Component({
  selector: 'app-radio',
  standalone: true,
  imports: [
    MatRadioModule,
    FormsModule,
    NzRadioModule,
    NzSelectModule,
    NzToolTipModule
  ],
  templateUrl: './radio.component.html',
  styleUrl: './radio.component.scss'
})
export class RadioComponent {
  @Input() name = '';
  @Input() field = '';
  @Input() listRadio: any[] = [];
  value = '';
  @Output() radioValue = new EventEmitter();
  handleChangeValue() {
    if (this.value === null) {
      this.value = '';
    }
    this.radioValue.emit({
      field: this.field,
      value: this.value
    })
  }
}
