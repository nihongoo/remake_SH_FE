import { Component } from '@angular/core';
import { TableCategory } from '../../../../../shared/interfaces/table-category.interface';
import { MatDialog } from '@angular/material/dialog';
import { TableCategoryService } from '../../../../../shared/services/table-category/table-category.service';
import { FormsModule } from '@angular/forms';
import { TableCategoryDataComponent } from './table-category-data/table-category-data.component';
import { AddTableCategoryFormComponent } from './table-category-form/add-table-category-form/add-table-category-form.component';
import { FilterBarComponent } from '../../../../components/admin/filter-bar/filter-bar.component';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { TableCategoryUpdateManyComponent } from './table-category-update-many/table-category-update-many.component';
import { ToasterService } from '../../../../toastr/toaster.service';
import { report } from '../../../../../shared/message/report';
import { NzModalModule, NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { NzDrawerModule, NzDrawerService } from 'ng-zorro-antd/drawer';
import { MatButtonModule } from '@angular/material/button';
import { MatTreeModule } from '@angular/material/tree';
import { TableDataComponent } from '../table/table-data/table-data.component';

@Component({
  selector: 'app-table-category',
  standalone: true,
  imports: [
    MatButtonModule,
    FormsModule,
    MatTreeModule,
    FilterBarComponent,
    NzPaginationModule,
    NzButtonModule,
    NzIconModule,
    TableCategoryDataComponent,
    TableCategoryUpdateManyComponent,
  ],
  templateUrl: './table-category.component.html',
  styleUrl: './table-category.component.scss',
})
export class TableCategoryComponent {

  total = 0;
  currPage = 1;
  pageSize = 25;
  keyword = '';
  sortBy = '';
  sortDirection = '';
  isVisible = false;
  listTableCategory: TableCategory[] = [];
  listChecked: string[] = [];
  done = false;

  constructor(
    private tableCategoryService: TableCategoryService,
    private dialog: MatDialog,
    private toastrService: ToasterService,
    private modal: NzModalService,
    private drawerService: NzDrawerService,
  ) { }
  ngOnInit(): void {
    this.getTableCategoriesPaging();
  }

  getTableCategoriesPaging() {
    this.tableCategoryService
      .getTableCategoriesPaging(
        this.currPage,
        this.pageSize,
        this.sortBy,
        this.sortDirection,
        this.keyword,
      )
      .subscribe((res) => {
        if (res && res.statusCode === 'SUCCESS') {
          this.listTableCategory = res.data;
          this.total = res.meta.total;
        } else {
          this.listTableCategory = [];
          this.total = 0;
        }
      });
  }

  handlePage() {
    this.getTableCategoriesPaging();
  }
  handleSetName($event: string) {
    this.keyword = $event;
    this.getTableCategoriesPaging();
  }
  openAddForm() {
    const modalRef = this.modal.create({
      nzTitle: 'Thêm danh mục bàn',
      nzContent: AddTableCategoryFormComponent,
      nzFooter: null,
      nzClosable: true,
    });
    modalRef.afterClose.asObservable().subscribe(
      result => {
        this.getTableCategoriesPaging();

      }
    )
    // modalRef.afterClose.asObservable().subscribe(result => {
    //     this.getTableCategoriesPaging;
    // });
  }
  handleSearch() {
    this.getTableCategoriesPaging();
  }
  handleSetDirection($event: any) {
    this.sortBy = $event.sortBy;
    this.sortDirection = $event.sortDirection;
    this.getTableCategoriesPaging();
  }
  openUpdateManyForm() {
    this.isVisible = !this.isVisible;
  }
  handleUpdate(listChecked: any) {
    this.listChecked = listChecked;
  }
  handleUpdateMany(level: number) {
    this.done = true;
    this.tableCategoryService
      .updateLevelTableCategories(this.listChecked, level)
      .subscribe((res) => {
        if (res.errors) {
          return;
        }
        if (res.data.failed > 0) {
          this.toastrService.info(
            report.type.info,
            report.message.success,
            `${res.data.success}/${res.data.success + res.data.failed}`,
          );
        } else {
          this.toastrService.success(
            report.type.success,
            report.message.success,
          );
        }
        this.done = false;
        this.listChecked = [];
        this.getTableCategoriesPaging();
      });
  }
  deleteMany() {
    this.done = true;
    this.tableCategoryService
      .deleteManyTableCategories(this.listChecked)
      .subscribe((res) => {
        if (res.errors) {
          return;
        }
        if (res.data.failed > 0) {
          this.toastrService.info(
            report.type.info,
            report.message.success,
            `${res.data.success}/${res.data.success + res.data.failed}`,
          );
        } else {
          this.toastrService.success(
            report.type.success,
            report.message.success,
          );
        }
        this.listChecked = [];
        this.done = false;
        this.getTableCategoriesPaging();
      });
  }
}
