import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { RoleService } from '../../../../../../../shared/services/role/role.service';
import { Role } from '../../../../../../../shared/interfaces/role.interface';
import { NzButtonModule } from 'ng-zorro-antd/button';

@Component({
  selector: 'app-add-form',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    NzInputModule,
    NzFormModule,
    NzButtonModule
  ],
  templateUrl: './add-form.component.html',
  styleUrl: './add-form.component.scss'
})
export class AddFormComponent {
  constructor(private roleService: RoleService) { }

  @Output() close = new EventEmitter();

  form = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.nullValidator])
  })
  addRole() {
    if (!this.form.value.name) {
      return;
    }
    const body: Role = {
      id: '',
      name: this.form.value.name
    };
    this.roleService.create(body).subscribe(
      res => {
        this.close.emit();
      }
    );
  }
  closeModal() {
    this.close.emit();
  }
}
