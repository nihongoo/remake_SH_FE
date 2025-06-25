import { Component, OnInit } from '@angular/core';
import { FoodDataComponent } from './food-data/food-data.component';
import { MenuService } from '../../../../../shared/services/menu.service';
import { Product } from '../../../../../shared/interfaces/product.interface';
import {
  MatDialog
} from '@angular/material/dialog';
import { AddFormComponent } from './food-form/add-form/add-form.component';
import { CategoryService } from '../../../../../shared/services/category/category.service';
import { Category } from '../../../../../shared/interfaces/category.interface';
import { FilterBarComponent } from '../../../../components/admin/filter-bar/filter-bar.component';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { FoodUpdateManyComponent } from './food-form/food-update-many/food-update-many.component';
import { ToasterService } from '../../../../toastr/toaster.service';
import { report } from '../../../../../shared/message/report';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-food',
  standalone: true,
  imports: [
    FoodDataComponent,
    FilterBarComponent,
    NzPaginationModule,
    NzButtonModule,
    NzIconModule,
    FoodUpdateManyComponent,
  ],
  templateUrl: './food.component.html',
  styleUrl: './food.component.scss'
})
export class FoodComponent implements OnInit {

  total = 0;
  currPage = 1;
  pageSize = 25;
  keyword = '';
  sortBy = '';
  sortDirection = 'DESC';
  status = '';
  destination = '';
  isVisible = false;
  listRadio: any[] = [
    {
      name: 'Nơi nhận',
      field: 'destination',
      data: [
        {
          name: 'Nhân viên',
          value: 'STAFF',
          col: '6'
        },
        {
          name: 'Bếp',
          value: 'KITCHEN',
          col: '6'
        }
      ]
    },
    {
      name: 'Trạng thái',
      field: 'status',
      data: [
        {
          name: 'Sẵn sàng',
          value: 'true',
          col: '6'
        },
        {
          name: 'Hết nguyên liệu',
          value: 'false',
          col: '6'
        }
      ]
    }
  ];
  listProduct: Product[] = [];
  category: Category[] = [];
  listChecked: string[] = [];
  done = false;


  constructor(
    private productService: MenuService,
    private dialog: MatDialog,
    private categoryService: CategoryService,
    private toastrService: ToasterService,
    private modal: NzModalService,
  ) { }
  ngOnInit(): void {
    this.getCategory();
    this.getProductsPaging();
  }
  getProductsPaging() {
    this.productService.getProductsPaging(this.currPage, this.pageSize, this.sortBy, this.sortDirection, this.keyword, this.status, this.destination).subscribe(
      (res) => {
        if (res.errors) {
          this.listProduct = [];
          this.total = 0;
        } else if (res.statusCode = 'SUCCESS') {
          this.listProduct = res.data;
          this.total = res.meta.total;
        }
      }
    )
  }
  getCategory() {
    this.categoryService.getAllCategories().subscribe(
      (res) => {
        this.category = res.data;
      }
    )
  }

  handleSetName(name: string = '') {
    this.keyword = name;
    this.getProductsPaging();
  }
  openAddForm() {
    const modalRef = this.modal.create({
      nzTitle: "Thêm món ăn",
      nzContent: AddFormComponent,
      nzFooter: null,
      nzWidth: '55%',
      nzClosable: true,
      nzData: this.category
    })
    modalRef.afterClose.subscribe((result) => {
      this.getProductsPaging();
    })

  }

  handleSetDirection(data: any) {
    this.sortDirection = data.sortDirection;
    this.sortBy = data.sortBy;
    this.getProductsPaging();
  }
  handSetRadioData($event: any) {
    if ($event.field === 'status') {
      this.status = $event.value
    }
    if ($event.field === 'destination') {
      this.destination = $event.value
    }
    this.getProductsPaging()
  }
  handleUpdate(listChecked: any) {
    this.listChecked = listChecked;
  }
  handleUpdateMany(status: boolean) {
    this.done = true;
    this.productService.updateStatusManyProduct(this.listChecked, status).subscribe(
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
        this.getProductsPaging();
      }
    )
  }
  openUpdateManyForm() {
    this.isVisible = !this.isVisible;
  }
  deleteMany() {
    this.done = true;
    this.productService.deleteManyProduct(this.listChecked).subscribe(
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
        this.getProductsPaging();
      }
    )
  }
}
