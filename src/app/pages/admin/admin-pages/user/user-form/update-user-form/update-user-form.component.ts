import { ChangeDetectionStrategy, Component, Inject } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { UserService } from '../../../../../../../shared/services/user/user.service';
import { Subject } from 'rxjs';
import { UserManage } from '../../../../../../../shared/interfaces/user.interface';
import {
  NZ_MODAL_DATA,
  NzModalModule,
  NzModalRef,
  NzModalService,
} from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzInputModule } from 'ng-zorro-antd/input';
import { report } from '../../../../../../../shared/message/report';
import { ToasterService } from '../../../../../../toastr/toaster.service';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { error } from '../../../../../../../shared/message/error';
import { RoleService } from '../../../../../../../shared/services/role/role.service';
import { Role } from '../../../../../../../shared/interfaces/role.interface';

@Component({
  selector: 'app-update-user-form',
  standalone: true,
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    FormsModule,
    ReactiveFormsModule,
    NzModalModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule,
    NzTabsModule,
    NzIconModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './update-user-form.component.html',
  styleUrl: './update-user-form.component.scss',
})
export class UpdateUserFormComponent {
  constructor(
    @Inject(NZ_MODAL_DATA) public data: any,
    private userService: UserService,
    private modal: NzModalRef,
    private roleService: RoleService,
    private toastrService: ToasterService,
  ) { }
  private destroy$ = new Subject<void>();
  user?: UserManage;
  passwordVisible = false;

  roles: Role[] = [];
  formPartial = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.nullValidator]),
    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.nullValidator,
    ]),
    phoneNumber: new FormControl('', [
      Validators.required,
      Validators.nullValidator,
    ]),
  });
  formPassword = new FormGroup(
    {
      password: new FormControl('', [
        Validators.required,
        Validators.nullValidator,
      ]),
      passwordCheck: new FormControl('', [
        Validators.required,
        Validators.nullValidator,
      ]),
    },
    { validators: this.passwordMatchValidator() },
  );
  formRole = new FormGroup({
    role: new FormControl('', [Validators.required, Validators.nullValidator]),
  });
  ngOnInit(): void {
    this.user = this.data.user;

    this.formPartial.patchValue({
      name: this.user?.name,
      email: this.user?.email,
      phoneNumber: this.user?.phoneNumber,
    });

    this.formPassword.patchValue({
      password: '',
      passwordCheck: '',
    });
    this.formRole.patchValue({
      role: this.user?.role,
    });
    this.roleService.getAll().subscribe(
      res => {
        this.roles = res.data
      }
    )
  }
  handlePartialUpdate() {
    // console.log(this.form.value);

    if (this.formPartial.invalid) {
      this.formPartial.markAllAsTouched();
      return;
    }

    const name = this.formPartial.value.name;
    const email = this.user?.email;
    const phoneNumber = this.formPartial.value.phoneNumber;

    this.userService
      .updatePartial(this.data.user.id, {
        name,
        email,
        phoneNumber,
      })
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
          return;
        }
        if (res.statusCode === 'SUCCESS') {
          this.toastrService.success(
            report.type.success,
            report.message.success,
          );
          this.modal.close(res.data);
        }
      });
  }
  handlePasswordUpdate() {
    // console.log(this.form.value);

    if (this.formPartial.invalid) {
      this.formPartial.markAllAsTouched();
      return;
    }

    const password = this.formPassword.value.password;
    if (!password) {
      return;
    }
    this.userService
      .updatePassword(this.data.user.id, password)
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
          return;
        }
        if (res.statusCode === 'SUCCESS') {
          this.toastrService.success(
            report.type.success,
            report.message.addToList_success,
          );
          this.modal.close(res.data);
        }
      });
  }
  handleRoleUpdate() {
    // console.log(this.form.value);

    if (this.formRole.invalid) {
      this.formRole.markAllAsTouched();
      return;
    }

    const role = this.formRole.value.role;
    if (!role) {
      return;
    }
    this.userService.updateRole(this.data.user.id, role).subscribe((res) => {
      if (res.errors) {
        res.errors.forEach(err => {
          for (const key in error.user) {
            const keyErr = key as keyof typeof error.user;
            if (err === keyErr) {
              this.toastrService.error(report.type.error, report.message.blank, error.user[keyErr]);
            }
          }
        })
        return;
      }
      if (res.statusCode === 'SUCCESS') {
        this.toastrService.success(
          report.type.success,
          report.message.addToList_success,
        );
        this.modal.close(res.data);
      }
    });
  }
  close(): void {
    this.modal.close();
  }

  passwordMatchValidator(): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      const password = formGroup.get('password')?.value;
      const passwordCheck = formGroup.get('passwordCheck')?.value;

      if (password !== passwordCheck) {
        return { passwordMismatch: true };
      }
      return null;
    };
  }
  blur(input: HTMLInputElement) {
    input.blur();
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
