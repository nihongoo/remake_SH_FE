import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';

@Component({
  selector: 'app-table-category-update-many',
  standalone: true,
  imports: [
    NzButtonModule,
    NzModalModule,
    NzFormModule,
    NzInputModule,
    ReactiveFormsModule,
    NzSelectModule,
    FormsModule,
    NzInputNumberModule
  ],
  templateUrl: './table-category-update-many.component.html',
  styleUrl: './table-category-update-many.component.scss'
})
export class TableCategoryUpdateManyComponent {
  @Input() isVisible = false;
  @Input() form: string[] = [];
  @Output() close = new EventEmitter();
  @Output() update = new EventEmitter();

  private fb = inject(NonNullableFormBuilder);
  validateForm = this.fb.group({
    level: this.fb.control(null, [Validators.required]),
  });

  handleOk(): void {
    this.update.emit(this.validateForm.value.level);
    this.close.emit();
    // this.close.emit();
  }

  handleCancel(): void {
    console.log('Button cancel clicked!');
    this.validateForm.patchValue({ level: null });
    this.close.emit();
  }
}
