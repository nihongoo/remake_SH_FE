import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { Product } from '../../../../../../shared/interfaces/product.interface';
import {
  MatDialog
} from '@angular/material/dialog';
import { FoodDetailComponent } from '../food-detail/food-detail.component';
import { CustomCurrencyPipe } from '../../../../../../shared/pipes/customCurrency.pipe';
import { NzTableModule, NzTableQueryParams } from 'ng-zorro-antd/table';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { UpdateFormComponent } from '../food-form/update-form/update-form.component';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { MenuService } from '../../../../../../shared/services/menu.service';
import { report } from '../../../../../../shared/message/report';
import { Category } from '../../../../../../shared/interfaces/category.interface';
import { CategoryService } from '../../../../../../shared/services/category/category.service';
import { NzDrawerModule, NzDrawerService } from 'ng-zorro-antd/drawer';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-food-data',
  standalone: true,
  imports: [
    CustomCurrencyPipe,
    NzTableModule,
    NzButtonModule,
    NzIconModule,
    NzToolTipModule,
    NzPopconfirmModule,
    NzDrawerModule
  ],
  templateUrl: './food-data.component.html',
  styleUrl: './food-data.component.scss'
})
export class FoodDataComponent implements OnChanges {
  constructor(private dialog: MatDialog,
    private productService: MenuService,
    private categories: CategoryService,
    private toastrService: ToasterService,
    private drawerService: NzDrawerService,
    private modal: NzModalService
  ) {
    this.getAllCategories();
  }
  @Input() listProduct?: Product[];
  @Input() done: boolean = false;
  @Output() refreshData = new EventEmitter();
  @Output() sortData = new EventEmitter();
  @Output() listChecked = new EventEmitter();
  checked = false;
  loading = false;
  indeterminate = false;
  setOfCheckedId = new Set<string>();
  categoryList: Category[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (this.done) {
      this.setOfCheckedId.clear();
      this.done = false;
      this.checked = false;
    }
  }

  handleClick(product: Product) {
    const drawerRef = this.drawerService.create({
      nzTitle: "Thông tin món ăn",
      nzContent: FoodDetailComponent,
      nzWidth: '60%',
      nzContentParams: {
        data: product,
      }
    });
    drawerRef.afterClose.subscribe(result => {
      this.refreshData.emit();
    })
  }
  getAllCategories() {
    this.categories.getAllCategories().subscribe(
      (res) => {
        if (res.errors) {
          return;
        }
        this.categoryList = res.data;
      }
    )
  }
  setSortByAndSortDirection(params: NzTableQueryParams): void {
    this.listProduct = undefined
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
    this.listProduct?.forEach(pro => {
      this.updateCheckedSet(pro.id, checked);
    })
  }
  showSelection() {
    this.listChecked.emit(this.setOfCheckedId);
  }
  openUpdateForm(product: Product) {
    const data = {
      product: product,
      categories: this.categoryList
    }
    const modalRef = this.modal.create({
      nzTitle: "Thêm món ăn",
      nzContent: UpdateFormComponent,
      nzFooter: null,
      nzWidth: '55%',
      nzClosable: true,
      nzData: data
    })
    modalRef.afterClose.asObservable().subscribe(
      result => {
        this.refreshData.emit()
      }
    )
  }
  deleteProduct(id: string) {
    this.productService.deleteProduct(id).subscribe(
      (res) => {
        if (res.statusCode === 'SUCCESS') {
          this.toastrService.success(report.type.success, report.message.addToList_success);
          this.refreshData.emit();
        }
      }
    )
  }
}
