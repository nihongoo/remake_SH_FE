import { Component, EventEmitter, Input, OnChanges, OnInit, Output, output, SimpleChanges } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { Category, CategoryFormat } from '../../../../../../shared/interfaces/category.interface';
import { MatDialog } from '@angular/material/dialog';
import { FormUpdateComponent } from '../form/form-update/form-update.component';
import { NzTableModule, NzTableQueryParams } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { ConfirmComponent } from '../../../../../components/admin/confirm/confirm.component';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { CategoryService } from '../../../../../../shared/services/category/category.service';
import { report } from '../../../../../../shared/message/report';
import { NzDrawerModule, NzDrawerService } from 'ng-zorro-antd/drawer';
import { CategoryDetailComponent } from '../category-detail/category-detail.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { Product } from '../../../../../../shared/interfaces/product.interface';
import { MenuService } from '../../../../../../shared/services/menu.service';
import { CategoryDragAndDropComponent } from '../category-drag-and-drop/category-drag-and-drop.component';

@Component({
  selector: 'app-category-data',
  standalone: true,
  imports: [
    MatTableModule,
    NzTableModule,
    NzIconModule,
    NzButtonModule,
    NzToolTipModule,
    NzPopconfirmModule,
    NzDrawerModule
  ],
  templateUrl: './category-data.component.html',
  styleUrl: './category-data.component.scss'
})
export class CategoryDataComponent implements OnChanges {
  constructor(
    private categoryService: CategoryService,
    private toastrService: ToasterService,
    private drawerService: NzDrawerService,
    private modal: NzModalService,
    private productService: MenuService
  ) { }
  @Input() listCategory: CategoryFormat[] = [];
  @Input() done = false;
  @Output() refreshData = new EventEmitter();
  @Output() sortData = new EventEmitter();
  @Output() listChecked = new EventEmitter();
  checked = false;
  loading = false;
  setOfCheckedId = new Set<string>();
  expandId: string[] = [];
  listProduct: Product[] = [];


  ngOnChanges(changes: SimpleChanges): void {
    if (this.done) {
      this.setOfCheckedId.clear();
    }
  }


  openEditForm(category: CategoryFormat) {
    const modalRef = this.modal.create({
      nzTitle: "Cập nhật danh mục",
      nzContent: FormUpdateComponent,
      nzFooter: null,
      nzWidth: '55%',
      nzClosable: true,
      nzData: category
    })
    modalRef.afterClose.asObservable().subscribe(
      result => {
        this.refreshData.emit();
      }
    )
  }
  openCategoryDetail(category: CategoryFormat) {
    const drawerRef = this.drawerService.create({
      nzTitle: "Thông tin danh mục",
      nzContent: CategoryDetailComponent,
      nzWidth: '60%',
      nzContentParams: {
        data: category,
      }
    });
    drawerRef.afterClose.subscribe(result => {
      this.refreshData.emit();
    })
  }
  onQueryParamsChange(params: NzTableQueryParams) {

    this.listCategory = [];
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
    console.log(data);

    this.sortData.emit(data);
  }
  onItemChecked(id: string, checked: boolean) {
    this.updateCheckedSet(id, checked);
  }
  updateCheckedSet(id: string, checked: boolean) {
    if (checked) {
      this.setOfCheckedId.add(id);
    } else {
      this.setOfCheckedId.delete(id);
    }
    const listChecked: string[] = [];
    this.setOfCheckedId.forEach(value => {
      listChecked.push(value)
    })
    this.listChecked.emit(listChecked);
  }
  onAllChecked(checked: boolean) {
    this.listCategory?.forEach(cate => {
      this.updateCheckedSet(cate.id, checked);
    })
  }
  onExpandChange(id: string) {
    if (!this.expandId.includes(id)) {
      this.expandId.push(id);
    } else {
      this.expandId = this.expandId.filter(f => f !== id);
    }
  }

  deleteCategory(id: string) {
    this.categoryService.deleteCategory(id).subscribe(
      (res) => {
        if (res.statusCode === 'SUCCESS') {
          this.toastrService.success(report.type.success, report.message.success);
          this.refreshData.emit()
        }
      }
    )
  }

  openDragAndDrop(category: CategoryFormat) {
    const category_child = category.category.sort((a, b) => a.index - b.index);
    if (!category_child) {
      return;
    }

    const modalRef = this.modal.create({
      nzTitle: "Sắp xếp danh mục",
      nzContent: CategoryDragAndDropComponent,
      nzFooter: null,
      nzClosable: true,
      nzData: category_child
    })
    modalRef.afterClose.asObservable().subscribe(
      result => {
        this.refreshData.emit();
      }
    )
  }
}
