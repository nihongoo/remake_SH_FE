import { Component, OnInit } from '@angular/core';
import { CategoryDataComponent } from './category-data/category-data.component';
import { CategoryService } from '../../../../../shared/services/category/category.service';
import { Category, CategoryFormat } from '../../../../../shared/interfaces/category.interface';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { FormAddComponent } from './form/form-add/form-add.component';
import { FilterBarComponent } from '../../../../components/admin/filter-bar/filter-bar.component';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { CategoryUpdateManyComponent } from './form/category-update-many/category-update-many.component';
import { ToasterService } from '../../../../toastr/toaster.service';
import { report } from '../../../../../shared/message/report';
import { NzModalService } from 'ng-zorro-antd/modal';
import { CategoryDragAndDropComponent } from './category-drag-and-drop/category-drag-and-drop.component';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [
    CategoryDataComponent,
    FormsModule,
    FilterBarComponent,
    NzPaginationModule,
    NzButtonModule,
    NzIconModule,
    CategoryUpdateManyComponent
  ],
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss'
})
export class CategoryComponent implements OnInit {

  constructor(
    private categoryService: CategoryService,
    private dialog: MatDialog,
    private toastrService: ToasterService,
    private modal: NzModalService,
  ) { }
  total = 0;
  currPage = 1;
  pageSize = 25;
  keyword = '';
  sortBy = '';
  sortDirection = 'DESC';
  isVisible = false;

  listCategory: CategoryFormat[] = [];
  allCategory: Category[] = [];

  listChecked: string[] = [];

  done = false;
  ngOnInit(): void {
    this.getAllCategory();
  }
  getCategoryPaging() {
    this.categoryService.getCategoriesPaging(this.currPage, this.pageSize, this.sortBy, this.sortDirection, this.keyword).subscribe(
      (res) => {
        this.total = res.meta.total;
        this.listCategory = []
        if (res.errors) {
          console.log(res.errors);
          return;
        }
        this.listCategory = res.data
      }
    )
  }
  setDirection($event: any) {
    this.sortBy = $event.sortBy;
    this.sortDirection = $event.sortDirection;
    this.getAllCategory()
  }
  setKeyword(keyword: string) {
    this.keyword = keyword;
    this.getAllCategory();
  }
  getAllCategory() {
    this.categoryService.getAllCategories().subscribe(
      (res) => {
        if (res.errors) {
          console.log(res.errors);
          return;
        }
        this.allCategory = res.data;
        this.getCategoryPaging()
      }
    )
  }
  openAddForm() {
    const modalRef = this.modal.create({
      nzTitle: "Thêm danh mục",
      nzContent: FormAddComponent,
      nzFooter: null,
      nzWidth: '55%',
      nzClosable: true,
      nzData: this.allCategory
    })
    modalRef.afterClose.asObservable().subscribe(
      result => {
        this.getAllCategory();
      }
    )
  }
  openDragAndDrop() {
    const category = this.allCategory.filter(f => f.category === null).sort((a, b) => a.index - b.index);
    const modalRef = this.modal.create({
      nzTitle: "Sắp xếp danh mục",
      nzContent: CategoryDragAndDropComponent,
      nzFooter: null,
      nzClosable: true,
      nzData: category
    })
    modalRef.afterClose.asObservable().subscribe(
      result => {
        this.getAllCategory();
      }
    )
  }
  handleUpdate(listChecked: any) {
    this.listChecked = listChecked;
  }
  openUpdateManyForm() {
    this.isVisible = !this.isVisible;
  }

  handleUpdateMany(destination: any) {
    this.done = true;
    this.categoryService.updateManyCategory(this.listChecked, destination).subscribe(
      res => {
        if (res.errors) {
          this.toastrService.error(report.type.error, report.message.error);
          return;
        }
        if (res.data.failed > 0) {
          this.toastrService.info(report.type.info, report.message.success, `${res.data.success}/${res.data.success + res.data.failed}`)
        } else {
          this.toastrService.success(report.type.success, report.message.success)
        }
        this.getAllCategory();
        this.done = false;

      }
    )
  }
  deleteMany() {
    this.done = true;
    this.categoryService.deleteManyCategory(this.listChecked).subscribe(
      res => {
        if (res.errors) {
          this.toastrService.error(report.type.error, report.message.error);
          return;
        }
        if (res.data.failed > 0) {
          this.toastrService.info(report.type.info, report.message.success, `${res.data.success}/${res.data.success + res.data.failed}`)
        } else {
          this.toastrService.success(report.type.success, report.message.success)
        }
        this.getAllCategory();
        this.done = false;
        this.listChecked = [];
      }
    )
  }
}
