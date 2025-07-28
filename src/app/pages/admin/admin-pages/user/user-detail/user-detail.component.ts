import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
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
import { ManageOrderPrefixComponent } from '../user-form/manage-order-prefix/manage-order-prefix.component';
import { OrderPrefixService } from '../../../../../../shared/services/order-prefix/order-prefix.service';
import { OrderPrefixResponse } from '../../../../../../shared/interfaces/order-prefix.interface';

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
    private drawerRef: NzDrawerRef,
    private orderPrefixService: OrderPrefixService,
  ) {}
  visible = false;
  orderPrefix: OrderPrefixResponse | undefined;

  size: 'large' | 'default' = 'default';
  handleChangeLanguage() {
    if (this.language === 'VN') {
      this.language = 'EN';
    } else {
      this.language = 'VN';
    }
  }
  ngOnInit(): void {
    this.getOrderPrefix();
  }
  getOrderPrefix() {
    this.orderPrefixService.getOrderPrefix().subscribe((res) => {
      this.orderPrefix = res.data;
    });
  }
  openOrderPrefix() {
    const modalRef = this.modal.create({
      nzTitle: 'Tên tiền tố hóa đơn',
      nzContent: ManageOrderPrefixComponent,
      nzData: {
        prefix: this.orderPrefix,
      },
      nzFooter: null,
      nzWidth: '50%',
      nzClosable: true,
    });
    modalRef.afterClose.asObservable().subscribe((result) => {
      if (result) {
        this.data = { ...result };
        this.cdr.detectChanges();
      }
    });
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
    modalRef.afterClose.asObservable().subscribe((result) => {
      if (result) {
        this.data = { ...result };
        console.log(this.data);
        this.cdr.detectChanges();
      }
    });
  }

  deleteUser(id: string) {
    this.userService.deleteUser(id).subscribe((res) => {
      if (res.errors) {
        this.toastrService.error(report.type.error, report.message.error);
        return;
      }
      this.toastrService.success(report.type.success, report.message.success);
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
