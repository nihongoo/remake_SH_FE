import { ChangeDetectorRef, Component, Inject, Input } from '@angular/core';
import {
  MatDialog,
  MatDialogModule,
} from '@angular/material/dialog';
import { Product } from '../../../../../../shared/interfaces/product.interface';
import { UpdateFormComponent } from '../food-form/update-form/update-form.component';
import { CategoryService } from '../../../../../../shared/services/category/category.service';
import { Category } from '../../../../../../shared/interfaces/category.interface';
import { MenuService } from '../../../../../../shared/services/menu.service';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { report } from '../../../../../../shared/message/report';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { CommonModule } from '@angular/common';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzDrawerModule, NzDrawerRef } from 'ng-zorro-antd/drawer';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzModalService } from 'ng-zorro-antd/modal';
import { CustomCurrencyPipe } from '../../../../../../shared/pipes/customCurrency.pipe';

@Component({
  selector: 'app-food-detail',
  standalone: true,
  imports: [
    CustomCurrencyPipe,
    CommonModule,
    MatDialogModule,
    NzButtonModule,
    NzDrawerModule,
    NzDescriptionsModule,
    NzToolTipModule,
    NzBadgeModule,
    NzPopconfirmModule,
  ],
  templateUrl: './food-detail.component.html',
  styleUrl: './food-detail.component.scss'
})
export class FoodDetailComponent {

  language = 'VN';
  categoryList: Category[] = [];
  @Input() data!: Product;
  size: 'large' | 'default' = 'default';
  constructor(
    private drawerRef: NzDrawerRef,
    private dialog: MatDialog,
    private categories: CategoryService,
    private productService: MenuService,
    private toastrService: ToasterService,
    private modal: NzModalService,
    private cdr: ChangeDetectorRef
  ) {
    this.getAllCategories();
  }
  handleChangeLanguage() {
    if (this.language === 'VN') {
      this.language = 'EN'
    } else {
      this.language = 'VN'
    }
  }
  getCategoryHierarchyNames(category: any, language: string): string {
    const names: string[] = [];
    let current = category;
    if (language === 'VN') {
      while (current) {
        if (current.name_vn) {
          names.unshift(current.name_vn);
        }
        current = current.category;
      }
    }
    if (language === 'EN') {
      while (current) {
        if (current.name_en) {
          names.unshift(current.name_en);
        }
        current = current.category;
      }
    }
    return names.join('>');
  }

  openUpdateForm() {
    const data = {
      product: this.data,
      categories: this.categoryList
    }
    const modalRef = this.modal.create({
      nzTitle: "Cập nhật món ăn",
      nzContent: UpdateFormComponent,
      nzFooter: null,
      nzWidth: '55%',
      nzClosable: true,
      nzData: data
    })
    modalRef.afterClose.asObservable().subscribe(
      result => {
        if (result) {
          this.data = { ...result };
          this.cdr.detectChanges();
        }
      }
    )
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
  deleteProduct(id: string) {
    this.productService.deleteProduct(id).subscribe(
      (res) => {
        if (res.errors?.includes('error.exist_product_in_order_detail')) {
          this.toastrService.error(report.type.error, report.message.product_existed_in_detail)
          return;
        }
        this.toastrService.success(report.type.success, report.message.success)
        this.drawerRef.close();
      }
    )

  }
}
