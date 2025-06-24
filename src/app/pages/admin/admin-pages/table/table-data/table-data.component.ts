import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TableWithTableCategory } from '../../../../../../shared/interfaces/table.interface';
import { TableDetailComponent } from '../table-detail/table-detail.component';
import { MatTableModule } from '@angular/material/table';
import { NzTableModule, NzTableQueryParams } from 'ng-zorro-antd/table';
import { UpdateTableFormComponent } from '../table-form/update-table-form/update-table-form.component';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { TableService } from '../../../../../../shared/services/table/table.service';
import { report } from '../../../../../../shared/report';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { TableCategoryService } from '../../../../../../shared/services/table-category/table-category.service';
import { TableCategory } from '../../../../../../shared/interfaces/table-category.interface';
import { NzDrawerModule, NzDrawerRef, NzDrawerService } from 'ng-zorro-antd/drawer';
import { CommonModule } from '@angular/common';
import { NzModalService } from 'ng-zorro-antd/modal';


@Component({
  selector: 'app-table-data',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    NzTableModule,
    NzIconModule,
    NzButtonModule,
    NzToolTipModule,
    NzPopconfirmModule,
    NzDrawerModule
  ],
  templateUrl: './table-data.component.html',
  styleUrl: './table-data.component.scss'
})
export class TableDataComponent {
  constructor(
    private drawerService: NzDrawerService,
    private dialog: MatDialog,
    private tableService: TableService,
    private toastrService: ToasterService,
    private modal: NzModalService,
    private tableCategoryService: TableCategoryService
  ) {
    this.getAllTableCategories();
   }
  @Input() listTable?: TableWithTableCategory[];
  @Input() done: boolean = false;
  @Output() refreshData = new EventEmitter();
  @Output() sortData = new EventEmitter();
  @Output() listChecked = new EventEmitter();
  checked = false;
  loading = false;
  indeterminate = false;
  setOfCheckedId = new Set<string>();
  tableCategoryList: TableCategory[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (this.done) {
      this.setOfCheckedId.clear();
      this.done = false;
      this.checked = false;
    }
    console.log(this.setOfCheckedId);

  }

  getAllTableCategories() {
    this.tableCategoryService.getTableCategoriesPaging().subscribe(
      (res) => {
        if (res.errors) {
          return;
        }
        this.tableCategoryList = res.data;
      }
    )
  }
  handleClick(table: TableWithTableCategory) {
    const drawerRef = this.drawerService.create({
        nzTitle: "Thông tin Bàn",
        nzContent: TableDetailComponent,
        nzWidth: '60%',
        nzContentParams:{
        data: table,
        }
    }
    );
    drawerRef.afterClose.subscribe(result => {
      this.refreshData.emit();
    });
  }

  setSortByAndSortDirection(params: NzTableQueryParams) {
    this.listTable = undefined;
    let sortBy = '';
    let sortDirection = '';
    params.sort.forEach(sort => {
      if (sort.value !== null) {
        sortBy = sort.key;
        if (sort.value === 'ascend') {
          sortDirection = 'ASC';
        } else {
          sortDirection = 'DESC';
        }
      }
    })
    this.sortData.emit({ sortBy, sortDirection });
  }
  onItemChecked(id: string, checked: boolean) {
    this.updateCheckedSet(id, checked);
  }
  updateCheckedSet(id: string, checked: boolean) {
    if (checked && !this.setOfCheckedId.has(id)) {
      this.setOfCheckedId.add(id);
    } else {
      this.setOfCheckedId.delete(id);
    }
    const listCheck: string[] = [];
    this.setOfCheckedId.forEach(value => {
      listCheck.push(value)
    })
    this.listChecked.emit(listCheck);
  }
  onAllChecked(checked: boolean) {
    this.listTable?.forEach(t => {
      this.updateCheckedSet(t.id, checked);
    })
  }
  showSelection() {
    this.listChecked.emit(this.setOfCheckedId);
  }
  openUpdateDialog(table: TableWithTableCategory) {
    const data1 = {
      table: table,
      tableCate: this.tableCategoryList
    }
    const modalRef = this.modal.create({
      nzTitle: "Cập nhật bàn",
      nzContent: UpdateTableFormComponent,
      nzData : data1,
      nzFooter: null
    })
    modalRef.afterClose.asObservable().subscribe(
      result => {
        this.refreshData.emit();
      }
    )
  }
  deleteUser(id: string) {
    this.tableService.deleteTable(id).subscribe(
      (res) => {
        if (res.statusCode === 'SUCCESS') {
          this.toastrService.success(report.type.success, report.message.addToList_success);
          this.dialog.closeAll();
          this.refreshData.emit();
        }
      }
    )
  }
}