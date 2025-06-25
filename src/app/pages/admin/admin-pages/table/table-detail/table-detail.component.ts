import { ChangeDetectorRef, Component, Inject, Input, input } from '@angular/core';
import { TableCategory } from '../../../../../../shared/interfaces/table-category.interface';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TableWithTableCategory } from '../../../../../../shared/interfaces/table.interface';
import { TableCategoryService } from '../../../../../../shared/services/table-category/table-category.service';
import { TableService } from '../../../../../../shared/services/table/table.service';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { UpdateFormComponent } from '../../food/food-form/update-form/update-form.component';
import { report } from '../../../../../../shared/message/report';
import { MatButtonModule } from '@angular/material/button';
import { UpdateTableFormComponent } from '../table-form/update-table-form/update-table-form.component';
import { ConfirmComponent } from '../../../../../components/admin/confirm/confirm.component';
import { Subject, takeUntil } from 'rxjs';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDrawerModule, NzDrawerRef } from 'ng-zorro-antd/drawer';
import { CommonModule } from '@angular/common';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { nzModalAnimations, NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-table-detail',
  standalone: true,
  imports: [MatButtonModule,
    MatDialogModule,
    NzButtonModule,
    NzDrawerModule,
    NzDescriptionsModule,
    NzToolTipModule,
    NzBadgeModule,
    NzPopconfirmModule,
    CommonModule
  ],
  templateUrl: './table-detail.component.html',
  styleUrl: './table-detail.component.scss'
})
export class TableDetailComponent {
  private destroy$ = new Subject<void>();
  language = 'VN';
  tableCategoryList: TableCategory[] = [];
  @Input() data: TableWithTableCategory = {
    id: "",
    category: {
      id: "",
      level: 1,
      name: ""
    },
    name: "",
    status: ""
  };

  constructor(
    private drawerRef: NzDrawerRef,
    private tableCategoryService: TableCategoryService,
    private tableService: TableService,
    private modal: NzModalService,
    private toastrService: ToasterService,
    private cdr: ChangeDetectorRef
  ) {
    this.getAllTableCategories();
  }
  visible = false;
  size: 'large' | 'default' = 'default';
  handleChangeLanguage() {
    if (this.language === 'VN') {
      this.language = 'EN'
    } else {
      this.language = 'VN'
    }
  }
  getAllTableCategories() {
    this.tableCategoryService.getTableCategories().subscribe(
      (res) => {
        if (res.errors) {
          return;
        }
        this.tableCategoryList = res.data;
      }
    )
  }
  openUpdateDialog() {
    const data1 = {
      table: this.data,
      tableCate: this.tableCategoryList
    }
    const modalRef = this.modal.create({
      nzTitle: 'Cập nhật thông tin bàn',
      nzContent: UpdateTableFormComponent,
      nzData: data1,
      nzFooter: null,
      nzClosable: true,
    });
    modalRef.afterClose.asObservable().subscribe(
      result => {
        if (result) {
          this.data = { ...result };
          this.cdr.detectChanges();
        }
      }
    )
  }

  deleteTable(id: string) {
    this.tableService.deleteTable(id).subscribe(
      (res) => {
        if (res.errors) {
          this.toastrService.error(report.type.error, report.message.success);
        }
        this.toastrService.success(report.type.success, report.message.success);
        this.drawerRef.close();
      }
    )
  }
}
