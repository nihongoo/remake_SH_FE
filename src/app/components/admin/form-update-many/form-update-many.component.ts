import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-update-many',
  standalone: true,
  imports: [
    NzButtonModule,
    NzModalModule,
    NzFormModule,
    NzInputModule,
    ReactiveFormsModule
  ],
  templateUrl: './form-update-many.component.html',
  styleUrl: './form-update-many.component.scss'
})
export class FormUpdateManyComponent implements OnInit{
  @Input() isVisible = false;
  @Input() form: string[] = [];
  @Output() close = new EventEmitter();

  private fb = inject(NonNullableFormBuilder);
  validateForm = this.fb.group({
    username: this.fb.control('', [Validators.required]),
    password: this.fb.control('', [Validators.required]),
    remember: this.fb.control(true)
  });

  ngOnInit(): void {
      
  }

  handleOk(): void {
    console.log('Button ok clicked!');
    this.close.emit();
  }

  handleCancel(): void {
    console.log('Button cancel clicked!');
    this.close.emit();
  }
}
