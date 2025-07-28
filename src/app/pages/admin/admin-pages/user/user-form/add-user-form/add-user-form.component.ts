import { ChangeDetectionStrategy, Component, Inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormGroupDirective,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { UserService } from '../../../../../../../shared/services/user/user.service';
import { ToasterService } from '../../../../../../toastr/toaster.service';
import { Subject } from 'rxjs';
import { Report } from '../../../../../../../shared/interface';
import { report } from '../../../../../../../shared/message/report';
import { NzModalRef } from 'ng-zorro-antd/modal';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { error } from '../../../../../../../shared/message/error';
import { RoleService } from '../../../../../../../shared/services/role/role.service';
import { Role } from '../../../../../../../shared/interfaces/role.interface';

@Component({
  selector: 'app-add-user-form',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    NzModalModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule,
    NzIconModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './add-user-form.component.html',
  styleUrl: './add-user-form.component.scss',
})
export class AddUserFormComponent {
  constructor(
    private userService: UserService,
    private roleService: RoleService,
    private toastrService: ToasterService,
    private modal: NzModalRef,
  ) { }
  private destroy$ = new Subject<void>();
  visible = false;
  passwordVisible = false;

  roles: Role[] = [];
  form = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.nullValidator]),
    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.nullValidator,
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.nullValidator,
    ]),
    phoneNumber: new FormControl('', [
      Validators.required,
      Validators.nullValidator,
    ]),
    role: new FormControl('', [Validators.required, Validators.nullValidator]),
  });

  ngOnInit(): void { 
    this.roleService.getAll().subscribe(
      res => {
        this.roles = res.data
      }
    )
  }

  getAllRole() {
    
  }

  handleSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const name = this.form.value.name;
    const email = this.form.value.email;
    const password = this.form.value.password;
    const phoneNumber = this.form.value.phoneNumber;
    const role = this.form.value.role;

    this.userService
      .createUser({ name, email, password, phoneNumber, role })
      .subscribe((res) => {
        if (res.errors) {
          res.errors.forEach(err => {
            for (const key in error.user) {
              const keyErr = key as keyof typeof error.user;
              if (err === keyErr) {
                this.toastrService.error(report.type.error, report.message.blank, error.user[keyErr]);
              }
            }
          })
        }
        if (res.statusCode === 'SUCCESS') {
          this.toastrService.success(
            report.type.success,
            report.message.addToList_success,
          );
          this.modal.close();
        }
      });
  }

  close(): void {
    this.modal.close();
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
