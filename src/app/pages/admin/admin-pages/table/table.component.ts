import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { FormsModule } from '@angular/forms';
import { MatTreeModule } from '@angular/material/tree';
import { TableWithTableCategory } from '../../../../../shared/interfaces/table.interface';
import { TableCategory } from '../../../../../shared/interfaces/table-category.interface';
import { TableService } from '../../../../../shared/services/table/table.service';
import { MatDialog } from '@angular/material/dialog';
import { TableCategoryService } from '../../../../../shared/services/table-category/table-category.service';
import { TableDataComponent } from "./table-data/table-data.component";
import { AddTableFormComponent } from './table-form/add-table-form/add-table-form.component';
import { FilterBarComponent } from '../../../../components/admin/filter-bar/filter-bar.component';
import { ISelect } from '../../../../../shared/interface';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { ToasterService } from '../../../../toastr/toaster.service';
import { report } from '../../../../../shared/message/report';
import { TableUpdateManyComponent } from "./table-update-many/table-update-many.component";
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzDrawerService } from 'ng-zorro-antd/drawer';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [
    MatButtonModule,
    FormsModule,
    MatTreeModule,
    TableDataComponent,
    FilterBarComponent,
    NzPaginationModule,
    NzButtonModule,
    NzIconModule,
    TableUpdateManyComponent
  ],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent {

  constructor(
    private tableService: TableService,
    private dialog: MatDialog,
    private toastrService: ToasterService,
    private modal: NzModalService,
    private drawerService: NzDrawerService,
    private tableCategoryService: TableCategoryService) {

  }
  total = 0;
  currPage = 1;
  pageSize = 25;
  keyword = '';
  sortBy = '';
  sortDirection = 'DESC';
  category = '';
  isVisible = false;

  listTable: TableWithTableCategory[] = [];
  tableCategory: TableCategory[] = [];
  tableCategorySelect: ISelect[] = [];
  listChecked: string[] = [];
  done = false;
  listRadio: any[] = [
    {
      name: 'Danh mục',
      field: 'table_category',
      data: this.tableCategorySelect
    }
  ];
  ngOnInit(): void {
    this.getTableCategory();
    this.getTablesPaging();
  }
  getTablesPaging() {
    this.tableService.getTablesPaging(
      this.currPage,
      this.pageSize,
      this.sortBy,
      this.sortDirection,
      this.keyword,
      this.category,
    ).subscribe(
      (res) => {
        if (res.errors) {
          this.listTable = [];
          this.total = 0;
        } else if (res.statusCode = 'SUCCESS') {
          this.listTable = res.data;
          this.total = res.meta.total;
        }
      }
    )
  }
  getTableCategory() {
    this.tableCategoryService.getTableCategories().subscribe(
      (res) => {
        if (res.errors) {
          this.tableCategory = [];
        } else {
          this.tableCategory = res.data;
          res.data.map(tc => {
            this.tableCategorySelect.push(
              {
                name: tc.name,
                value: tc.id,
                col: '6'
              }
            )
          })

        }
      }
    );
  }
  handlePage() {
    this.getTablesPaging();
  }
  handleSetName(name: string) {
    this.keyword = name;
    this.getTablesPaging();
  }
  openAddForm() {
    const modalRef = this.modal.create({
      nzTitle: "Thêm bàn",
      nzContent: AddTableFormComponent,
      nzFooter: null,
      nzClosable: true,
      nzData: this.tableCategory,
    })
    modalRef.afterClose.asObservable().subscribe(
      result => {
        this.getTablesPaging();
      }
    )
  }
  handleSetDirection(sortData: any) {
    this.sortBy = sortData.sortBy;
    this.sortDirection = sortData.sortDirection;
    this.getTablesPaging()
  }
  setRadioData($event: any) {
    console.log($event);

    if ($event.field === 'table_category') {
      this.category = $event.value;
    }
    this.getTablesPaging();
  }
  handleUpdate(listChecked: any) {
    this.listChecked = listChecked;
  }
  handleUpdateMany(categoryId: string) {
    this.done = true;
    this.tableService.updateCategoryManyTables(this.listChecked, categoryId).subscribe(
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
        this.getTablesPaging();
      }
    )
  }
  openUpdateManyForm() {
    this.isVisible = !this.isVisible;
  }
  deleteMany() {
    this.done = true;
    this.tableService.deleteManyTables(this.listChecked).subscribe(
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
        this.getTablesPaging();
      }
    )
  }
}
