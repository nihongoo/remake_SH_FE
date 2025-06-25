import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UserManage } from '../../../../../../shared/interfaces/user.interface';
import { UserDetailComponent } from '../user-detail/user-detail.component';
import { NzTableModule, NzTableQueryParams } from 'ng-zorro-antd/table';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { UpdateUserFormComponent } from '../user-form/update-user-form/update-user-form.component';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { UserService } from '../../../../../../shared/services/user/user.service';
import { report } from '../../../../../../shared/message/report';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzDrawerModule, NzDrawerService } from 'ng-zorro-antd/drawer';
import { CommonModule } from '@angular/common';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-user-data',
  standalone: true,
  imports: [
    CommonModule,
    NzTableModule,
    NzIconModule,
    NzButtonModule,
    NzToolTipModule,
    NzPopconfirmModule,
    NzDrawerModule,
  ],
  templateUrl: './user-data.component.html',
  styleUrl: './user-data.component.scss',
})
export class UserDataComponent {
  constructor(
    private dialog: MatDialog,
    private drawerService: NzDrawerService,
    private userService: UserService,
    private modal: NzModalService,
    private toastrService: ToasterService,
  ) { }

  @Input() done = false;
  @Input() listUser?: UserManage[];
  @Output() refreshData = new EventEmitter();
  @Output() sortData = new EventEmitter();
  @Output() listChecked = new EventEmitter();
  checked = false;
  setOfCheckedId = new Set<string>();
  indeterminate = false;

  isVisible = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (this.done) {
      this.setOfCheckedId.clear();
      this.done = false;
      this.checked = false;
    }
  }

  handleClick(user: UserManage) {
    const drawerRef = this.drawerService.create({
      nzTitle: 'Thông tin người dùng',
      nzContent: UserDetailComponent,
      nzWidth: '60%',
      nzContentParams: {
        data: user,
      },
    });
    drawerRef.afterClose.subscribe(
      result => {
        this.refreshData.emit();
      }
    )
  }

  updateCheckedSet(id: string, checked: boolean) {
    if (checked && !this.setOfCheckedId.has(id)) {
      this.setOfCheckedId.add(id);
    } else {
      this.setOfCheckedId.delete(id);
    }
    const listChecked: string[] = [];
    this.setOfCheckedId.forEach((value) => {
      listChecked.push(value);
    });
    this.listChecked.emit(listChecked);
  }
  setSortByAndSortDirection(data: { sortBy: string; sortDirection: string }) {
    this.listUser = undefined;
    this.sortData.emit(data);
  }

  onItemChecked(id: string, checked: boolean) {
    this.updateCheckedSet(id, checked);
  }

  onAllChecked(checked: boolean) {
    this.listUser?.forEach((user) => {
      this.updateCheckedSet(user.id, checked);
    });
  }
  onQueryParamsChange(params: NzTableQueryParams) {
    let sortBy = '';
    let sortDirection = '';
    params.sort.forEach((sort) => {
      if (sort.value !== null) {
        sortBy = sort.key;
        if (sort.value === 'ascend') {
          sortDirection = 'ASC';
        } else {
          sortDirection = 'DESC';
        }
      }
    });

    const data = {
      sortBy: sortBy,
      sortDirection: sortDirection,
    };
    this.setSortByAndSortDirection(data);
  }
  showSelection() {
    this.listChecked.emit(this.setOfCheckedId);
  }

  openUpdateDialog(user: UserManage) {
    // const dialogRef = this.dialog.open(UpdateUserFormComponent, {
    //   data: {
    //     user: user,
    //   },
    // });
    // dialogRef.afterClosed().subscribe((result) => {
    //   this.refreshData.emit();
    // });
    const modalRef = this.modal.create({
      nzTitle: 'Cập nhật người dùng',
      nzContent: UpdateUserFormComponent,
      nzData: {
        user: user,
      },
      nzFooter: null,
      nzWidth: '55%',
      nzClosable: true,
    });
    modalRef.afterClose.subscribe((result) => {
      this.refreshData.emit();
    });
  }
  deleteUser(id: string) {
    this.userService.deleteUser(id).subscribe((res) => {
      if (res.statusCode === 'SUCCESS') {
        this.toastrService.success(
          report.type.success,
          report.message.addToList_success,
        );
        this.dialog.closeAll();
        this.refreshData.emit();
      }
    });
  }
}
