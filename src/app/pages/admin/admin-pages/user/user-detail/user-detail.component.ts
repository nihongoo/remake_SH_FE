import { ChangeDetectorRef, Component, Inject, Input } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
} from '@angular/material/dialog';
import { UserManage } from '../../../../../../shared/interfaces/user.interface';
import { UserService } from '../../../../../../shared/services/user/user.service';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { UpdateUserFormComponent } from '../user-form/update-user-form/update-user-form.component';
import { report } from '../../../../../../shared/message/report';
import { MatButtonModule } from '@angular/material/button';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDrawerModule, NzDrawerRef } from 'ng-zorro-antd/drawer';
import { CommonModule } from '@angular/common';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatDialogModule,
    NzButtonModule,
    NzDrawerModule,
    NzDescriptionsModule,
    NzToolTipModule,
    NzBadgeModule,
    NzPopconfirmModule,
  ],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.scss',
})
export class UserDetailComponent {
  language = 'VN';
  @Input() data!: UserManage;

  constructor(
    private userService: UserService,
    private toastrService: ToasterService,
    private modal: NzModalService,
    private cdr: ChangeDetectorRef,
    private drawerRef: NzDrawerRef
  ) { }
  visible = false;
  size: 'large' | 'default' = 'default';
  handleChangeLanguage() {
    if (this.language === 'VN') {
      this.language = 'EN';
    } else {
      this.language = 'VN';
    }
  }

  openUpdateDialog() {
    const modalRef = this.modal.create({
      nzTitle: 'Cập nhật người dùng',
      nzContent: UpdateUserFormComponent,
      nzData: {
        user: this.data,
      },
      nzFooter: null,
      nzWidth: '55%',
      nzClosable: true,
    });
    modalRef.afterClose.asObservable().subscribe(
      result => {
        if (result) {
          this.data = { ...result };
          console.log(this.data);
          this.cdr.detectChanges();
        }
      }
    )
  }

  deleteUser(id: string) {
    this.userService.deleteUser(id).subscribe((res) => {
      if (res.errors) {
        this.toastrService.error(report.type.error, report.message.error);
        return;
      }
      this.toastrService.success(
        report.type.success,
        report.message.success,
      );
      this.drawerRef.close();

    });
  }

  open(): void {
    this.visible = true;
  }

  close(): void {
    this.visible = false;
  }
}
