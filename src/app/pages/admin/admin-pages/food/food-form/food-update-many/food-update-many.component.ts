import { Component, EventEmitter, inject, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzSelectModule } from 'ng-zorro-antd/select';


@Component({
  selector: 'app-food-update-many',
  standalone: true,
  imports: [
    NzButtonModule,
    NzModalModule,
    NzFormModule,
    NzInputModule,
    ReactiveFormsModule,
    NzSelectModule
  ],
  templateUrl: './food-update-many.component.html',
  styleUrl: './food-update-many.component.scss'
})
export class FoodUpdateManyComponent {
  @Input() isVisible = false;
  @Input() form: string[] = [];
  @Output() close = new EventEmitter();
  @Output() update = new EventEmitter();

  private fb = inject(NonNullableFormBuilder);
  validateForm = this.fb.group({
    status: this.fb.control(null, [Validators.required]),
  });

  handleOk(): void {
    this.update.emit(this.validateForm.value.status);
    this.close.emit();
  }

  handleCancel(): void {
    console.log('Button cancel clicked!');
    this.validateForm.patchValue({ status: null });
    this.close.emit();
  }
}
