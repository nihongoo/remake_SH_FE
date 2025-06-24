import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { TableCategory } from '../../../../../../shared/interfaces/table-category.interface';

@Component({
  selector: 'app-table-update-many',
  standalone: true,
  imports: [
    NzButtonModule,
    NzModalModule,
    NzFormModule,
    NzInputModule,
    ReactiveFormsModule,
    NzSelectModule
  ],
  templateUrl: './table-update-many.component.html',
  styleUrl: './table-update-many.component.scss'
})
export class TableUpdateManyComponent {
  @Input() isVisible = false;
  @Input() form: string[] = [];
  @Input() categories: TableCategory[] = [];
  @Output() close = new EventEmitter();
  @Output() update = new EventEmitter();

  private fb = inject(NonNullableFormBuilder);
  validateForm = this.fb.group({
    categoryId: this.fb.control('', [Validators.required]),
  });

  handleOk(): void {
    this.update.emit(this.validateForm.value.categoryId);
    this.close.emit();
  }

  handleCancel(): void {
    console.log('Button cancel clicked!');
    this.validateForm.patchValue({ categoryId: '' });
    this.close.emit();
  }
}
