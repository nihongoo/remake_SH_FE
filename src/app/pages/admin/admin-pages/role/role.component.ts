import { Component, OnInit } from '@angular/core';
import { FilterBarComponent } from '../../../../components/admin/filter-bar/filter-bar.component';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { DataComponent } from '../../../../components/admin/data/data.component';
import { RoleService } from '../../../../../shared/services/role/role.service';
import { Role, RoleBody } from '../../../../../shared/interfaces/role.interface';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { AddFormComponent } from './form/add-form/add-form.component';
import { UpdateFormComponent } from './form/update-form/update-form.component';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';

@Component({
  selector: 'app-role',
  standalone: true,
  imports: [
    FilterBarComponent,
    NzButtonModule,
    NzModalModule,
    DataComponent,
    AddFormComponent,
    UpdateFormComponent,
    NzPaginationModule
  ],
  templateUrl: './role.component.html',
  styleUrl: './role.component.scss'
})
export class RoleComponent implements OnInit {


  constructor(
    private roleService: RoleService
  ) { }

  isVisibleAddForm = false;
  isVisibleUpdateForm = false;
  roleData?: Role;

  //params
  total = 0;
  currPage = 1;
  pageSize = 25;
  name = '';
  sortBy = '';
  sortDirection = '';

  //table header
  listHeader = [
    {
      name: 'Vai trò',
      collumnKey: 'name',
      canSort: true,
      width: '',
      type: ''
    },
  ]

  //table data
  listRole: Role[] = [];

  //table action
  actionBtn: string[] = [
    'update',
    'delete'
  ];


  ngOnInit(): void {
    this.getRolePaging();
  }

  getRolePaging() {
    this.roleService.getRolePaging(this.currPage,this.pageSize,this.sortBy,this.sortDirection,this.name).subscribe(
      res => {
        if (res.errors) {
          this.listRole = [];
          return;
        }
        this.total = res.meta.total
        this.listRole = res.data;
      }
    )
  }

  handleSetName($event: any) {
    this.name = $event;
    this.getRolePaging();
  }

  handleSortData($event: any) {
    this.sortBy = $event.sortBy;
    this.sortDirection = $event.sortDirection;
    this.getRolePaging();
  }




  openAddForm() {
    this.isVisibleAddForm = true;
  }
  closeAddForm() {
    this.isVisibleAddForm = false;
    this.getRolePaging();
  }

  openUpdateForm(data: Role) {
    this.roleData = data;
    if (!this.roleData) {
      return;
    }
    this.isVisibleUpdateForm = true;
  }
  closeUpdateForm() {
    this.isVisibleUpdateForm = false;
    this.getRolePaging();
  }

  deleteRole(id: string) {    
    this.roleService.delete(id).subscribe(
      res => {
        this.getRolePaging();
      }
    )
  }
}
