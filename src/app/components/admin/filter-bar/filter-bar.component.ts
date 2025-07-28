import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { InputComponent } from './input/input.component';
import { DatePickerComponent } from './date-picker/date-picker.component';
import { MatExpansionModule } from '@angular/material/expansion';
import { RadioComponent } from './radio/radio.component';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { SortComponent } from './sort/sort.component';

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [
    InputComponent,
    DatePickerComponent,
    MatExpansionModule,
    RadioComponent,
    NzIconModule,
    NzButtonModule,
    NzPopconfirmModule,
    SortComponent
  ],
  templateUrl: './filter-bar.component.html',
  styleUrl: './filter-bar.component.scss'
})
export class FilterBarComponent {
  @Input() haveInput = false;
  @Input() haveDate = false;
  @Input() haveSort = false;
  @Input() listRadio: any[] = [];
  @Input() haveExpand = false;
  @Input() haveListChecked = false;
  @Input() haveUpdateBtn = true;
  @Input() titleSelection = '';
  isOpen = false;
  @Output() open = new EventEmitter();
  @Output() name = new EventEmitter();
  @Output() data = new EventEmitter();
  @Output() selectDate = new EventEmitter();
  @Output() changeSort = new EventEmitter();
  @Output() updateMany = new EventEmitter();
  @Output() deleteMany = new EventEmitter();

  openExpand() {
    this.isOpen = !this.isOpen;
    this.open.emit();
  }
  setName(name: string | null) {
    if (name === null) {
      this.name.emit('');
      return;
    }
    this.name.emit(name);
  }
  handleSetRadioValue($event: any) {
    this.data.emit($event);
  }

  setDate($event: any) {
    this.selectDate.emit($event);
  }
  setSort($event: any) {
    this.changeSort.emit($event);
  }
  handleUpdate() {
    this.updateMany.emit();
  }
  handleDelete() {
    this.deleteMany.emit()
  }

}
