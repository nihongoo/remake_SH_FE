import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { Role } from '../../../../../../../shared/interfaces/role.interface';
import { RoleService } from '../../../../../../../shared/services/role/role.service';

@Component({
  selector: 'app-update-form',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    NzInputModule,
    NzFormModule,
    NzButtonModule
  ],
  templateUrl: './update-form.component.html',
  styleUrl: './update-form.component.scss'
})
export class UpdateFormComponent implements OnInit {
  constructor(
    private roleService: RoleService
  ) { }
  @Input() role?: Role;
  @Output() close = new EventEmitter();

  form = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.nullValidator])
  })

  ngOnInit(): void {
    this.form.patchValue({ name: this.role?.name });
    console.log(this.form.value);

  }

  updateRole() {
    if (!this.role || !this.form.value.name) {
      return;
    }
    const body: Role = {
      id: this.role.id,
      name: this.form.value.name
    }
    this.roleService.update(body).subscribe(
      res => {
        this.close.emit();
      }
    )
  }
  closeModal() {
    this.close.emit();
  }
}
