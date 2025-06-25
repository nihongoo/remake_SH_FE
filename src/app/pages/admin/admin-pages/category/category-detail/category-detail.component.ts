import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { Category, CategoryFormat } from '../../../../../../shared/interfaces/category.interface';
import { NzDrawerModule, NzDrawerRef } from 'ng-zorro-antd/drawer';
import { FormUpdateComponent } from '../form/form-update/form-update.component';
import { CategoryService } from '../../../../../../shared/services/category/category.service';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { report } from '../../../../../../shared/message/report';
import { MatButtonModule } from '@angular/material/button';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { CommonModule } from '@angular/common';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-category-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    NzButtonModule,
    NzDrawerModule,
    NzDescriptionsModule,
    NzToolTipModule,
    NzBadgeModule,
    NzPopconfirmModule,
  ],
  templateUrl: './category-detail.component.html',
  styleUrl: './category-detail.component.scss'
})
export class CategoryDetailComponent implements OnInit {
  language = 'VN';
  @Input() data!: CategoryFormat;

  constructor(
    private drawerRef: NzDrawerRef,
    private dialog: MatDialog,
    private categoryService: CategoryService,
    private toastrService: ToasterService,
    private modal: NzModalService,
    private cdr: ChangeDetectorRef
  ) { }
  visible = false;
  size: 'large' | 'default' = 'default';
  listSubCate_vn: string = '';
  listSubCate_en: string = '';

  ngOnInit(): void {
    let subString_vn: string[] = [];
    let subString_en: string[] = [];
    this.data.category?.forEach(cate => {
      subString_vn.push(cate.name_vn);
    })
    this.data.category?.forEach(cate => {
      subString_en.push(cate.name_en);
    })
    this.listSubCate_vn = subString_vn.join(", ");
    this.listSubCate_en = subString_en.join(", ");
  }
  handleChangeLanguage() {
    if (this.language === 'VN') {
      this.language = 'EN';
    } else {
      this.language = 'VN'
    }
  }

  openUpdateDialog() {
    const modalRef = this.modal.create({
      nzTitle: "Cập nhật danh mục",
      nzContent: FormUpdateComponent,
      nzFooter: null,
      nzWidth: '55%',
      nzClosable: true,
      nzData: this.data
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

  deleteCategory(id: string) {
    this.categoryService.deleteCategory(id).subscribe(
      (res) => {
        if (res.errors) {
          this.toastrService.success(report.type.error, report.message.error);
          return;
        }
        this.toastrService.success(report.type.success, report.message.success);
        this.drawerRef.close();
      }
    )
  }

  open(): void {
    this.visible = true;
  }

  close(): void {
    this.visible = false;
  }
}
