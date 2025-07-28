import { Component } from '@angular/core';
import { UserDataComponent } from './user-data/user-data.component';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { InputComponent } from '../../../../components/admin/filter-bar/input/input.component';
import { FormsModule } from '@angular/forms';
import { MatTreeModule } from '@angular/material/tree';
import { UserManage } from '../../../../../shared/interfaces/user.interface';
import { UserService } from '../../../../../shared/services/user/user.service';
import { MatDialog } from '@angular/material/dialog';
import { AddUserFormComponent } from './user-form/add-user-form/add-user-form.component';
import { FilterBarComponent } from '../../../../components/admin/filter-bar/filter-bar.component';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { ToasterService } from '../../../../toastr/toaster.service';
import { report } from '../../../../../shared/message/report';
import { UserUpdateManyComponent } from "./user-update-many/user-update-many.component";
import { NzModalService } from 'ng-zorro-antd/modal';
import { RoleService } from '../../../../../shared/services/role/role.service';
import { Role } from '../../../../../shared/interfaces/role.interface';


@Component({
  selector: 'app-user',
  standalone: true,
  imports: [
    NzPaginationModule,
    FormsModule,
    UserDataComponent,
    FilterBarComponent,
    NzButtonModule,
    NzIconModule,
    UserUpdateManyComponent
  ],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {

  total = 0;
  currPage = 1;
  pageSize = 25;
  keyword = '';
  sortBy = '';
  sortDirection = 'DESC';
  role = '';
  listRole = {
    name: 'Vai trò',
    field: 'role',
    data: []
  };
  listRadio: any[] = [
    this.listRole
  ];

  listUser: UserManage[] = [];
  listChecked: string[] = [];
  done = false;
  isVisible = false;

  constructor(
    private userService: UserService,
    private modal: NzModalService,
    private toastrService: ToasterService,
    private roleService: RoleService
  ) { }

  ngOnInit(): void {
    this.getUsersPaging();
    this.roleService.getAll().subscribe(
      res => {
        this.listRole.data = res.data as any;
      }
    )
  }

  getUsersPaging() {
    this.userService.getUsersPaging(
      this.currPage,
      this.pageSize,
      this.sortBy,
      this.sortDirection,
      this.keyword,
      this.role
    ).subscribe(
      (res) => {
        if (res.errors) {
          this.listUser = [];
          this.total = 0;
        } else if (res.statusCode === 'SUCCESS') {
          this.listUser = res.data;
          this.total = res.meta.total;
        }
      }
    )
  }

  handlePage() {
    this.getUsersPaging();
  }
  handleSetName(name: string) {
    this.keyword = name;
    this.getUsersPaging();
  }
  openAddForm() {
    const modalRef = this.modal.create({
      nzTitle: "Thêm người dùng",
      nzContent: AddUserFormComponent,
      nzFooter: null,
      nzWidth: '55%',
      nzClosable: true,
    })
    modalRef.afterClose.asObservable().subscribe(result => {
      this.getUsersPaging();

    })
  }
  handleUpdate(listChecked: any) {
    this.listChecked = listChecked;
  }
  handleSetDirection(sortData: any) {
    this.sortBy = sortData.sortBy;
    this.sortDirection = sortData.sortDirection;
    this.getUsersPaging();
  }
  handleSetRole($event: any) {
    console.log($event);

    if ($event.field === 'role') {
      this.role = $event.value
    }
    this.getUsersPaging();
  }
  handleUpdateMany(role: string) {
    this.done = true;
    this.userService.updateRoleManyUsers(this.listChecked, role).subscribe(
      res => {
        if (res.errors) {
          return;
        }
        if (res.data.failed > 0) {
          this.toastrService.info(report.type.info, report.message.success, `${res.data.success}/${res.data.success + res.data.failed}`)
        } else {
          this.toastrService.success(report.type.success, report.message.success)
        }
        this.done = false;
        this.listChecked = [];
        this.getUsersPaging();
      }
    )
  }
  openUpdateManyForm() {
    this.isVisible = !this.isVisible;
  }
  deleteMany() {
    this.done = true;
    this.userService.deleteManyUsers(this.listChecked).subscribe(
      res => {
        if (res.errors) {
          return;
        }
        if (res.data.failed > 0) {
          this.toastrService.info(report.type.info, report.message.success, `${res.data.success}/${res.data.success + res.data.failed}`)
        } else {
          this.toastrService.success(report.type.success, report.message.success)
        }
        this.listChecked = [];
        this.done = false;
        this.getUsersPaging();
      }
    )
  }
}
