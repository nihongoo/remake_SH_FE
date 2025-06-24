import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzSelectModule } from 'ng-zorro-antd/select';


@Component({
  selector: 'app-category-update-many',
  standalone: true,
  imports: [
    NzButtonModule,
    NzModalModule,
    NzFormModule,
    NzInputModule,
    ReactiveFormsModule,
    NzSelectModule
  ],
  templateUrl: './category-update-many.component.html',
  styleUrl: './category-update-many.component.scss'
})
export class CategoryUpdateManyComponent {
  @Input() isVisible = false;
  @Input() form: string[] = [];
  @Output() close = new EventEmitter();
  @Output() update = new EventEmitter();

  private fb = inject(NonNullableFormBuilder);
  validateForm = this.fb.group({
    destination: this.fb.control(null, [Validators.required]),
  });

  handleOk(): void {
    this.update.emit(this.validateForm.value.destination);
    this.close.emit();
  }

  handleCancel(): void {
    this.validateForm.patchValue({ destination: null });
    this.close.emit();
  }
}
