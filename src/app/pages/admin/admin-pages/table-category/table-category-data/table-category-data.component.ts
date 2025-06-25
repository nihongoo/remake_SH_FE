import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TableCategory } from '../../../../../../shared/interfaces/table-category.interface';
import { MatTableModule } from '@angular/material/table';
import { TableCategoryDetailComponent } from '../table-category-detail/table-category-detail.component';
import { NzTableModule, NzTableQueryParams } from 'ng-zorro-antd/table';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { UpdateTableCategoryFormComponent } from '../table-category-form/update-table-category-form/update-table-category-form.component';
import { report } from '../../../../../../shared/message/report';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { TableCategoryService } from '../../../../../../shared/services/table-category/table-category.service';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzDragService } from 'ng-zorro-antd/core/services';
import { TableCategoryComponent } from '../table-category.component';
import { NzDrawerModule, NzDrawerService } from 'ng-zorro-antd/drawer';
import { CommonModule } from '@angular/common';
import { NzModalService } from 'ng-zorro-antd/modal';


@Component({
  selector: 'app-table-category-data',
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
  templateUrl: './table-category-data.component.html',
  styleUrl: './table-category-data.component.scss'
})
export class TableCategoryDataComponent {

  constructor(
    private drawerService: NzDrawerService,
    private dialog: MatDialog,
    private tableCategoryService: TableCategoryService,
    private modal: NzModalService,
    private toastrService: ToasterService
  ) { }

  @Input() listTableCategory?: TableCategory[];
  @Input() done: boolean = false;
  @Output() refreshData = new EventEmitter();
  @Output() sortData = new EventEmitter();
  @Output() listChecked = new EventEmitter();
  checked = false;
  loading = false;
  indeterminate = false;
  setOfCheckedId = new Set<string>();

  ngOnChanges(changes: SimpleChanges): void {
    if (this.done) {
      this.setOfCheckedId.clear();
      this.done = false;
      this.checked = false;
    }
    console.log(this.setOfCheckedId);

  }

  handleClick(tableCategory: TableCategory) {
    const drawerRef = this.drawerService.create({
      nzTitle: "Thông tin Danh Mục Bàn",
      nzContent: TableCategoryDetailComponent,
      nzWidth: '60%',
      nzContentParams: {
        data: tableCategory,
      }
    }
    );
    drawerRef.afterClose.subscribe(result => {
      this.refreshData.emit();
    });
  }
  setSortByAndSortDirection(params: NzTableQueryParams) {
    this.listTableCategory = undefined;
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
    const data = {
      sortBy: sortBy,
      sortDirection: sortDirection
    }
    this.sortData.emit(data);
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
    this.listTableCategory?.forEach(t => {
      this.updateCheckedSet(t.id, checked);
    })
  }
  showSelection() {
    this.listChecked.emit(this.setOfCheckedId);
  }
  openUpdateForm(tableCategory: TableCategory) {
    const modalRef = this.modal.create({
      nzTitle: "Cập nhật bàn",
      nzContent: UpdateTableCategoryFormComponent,
      nzData: tableCategory,
      nzFooter: null
    })
    modalRef.afterClose.asObservable().subscribe(
      result => {
        this.refreshData.emit();
      }
    )
  }
  deleteTableCategory(id: string) {
    this.tableCategoryService.deleteTableCategory(id).subscribe(
      (res) => {
        if (res.statusCode === 'SUCCESS') {
          this.toastrService.success(report.type.success, report.message.addToList_success);
          this.refreshData.emit();
        }
      }
    )
  }
}
