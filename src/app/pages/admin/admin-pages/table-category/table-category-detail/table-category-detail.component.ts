import { ChangeDetectorRef, Component, Inject, Input } from '@angular/core';
import { TableCategory } from '../../../../../../shared/interfaces/table-category.interface';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { UpdateTableCategoryFormComponent } from '../table-category-form/update-table-category-form/update-table-category-form.component';
import { TableCategoryService } from '../../../../../../shared/services/table-category/table-category.service';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { report } from '../../../../../../shared/message/report';
import { ConfirmComponent } from '../../../../../components/admin/confirm/confirm.component';
import { Subject, takeUntil } from 'rxjs';
import { NzDrawerModule, NzDrawerRef } from 'ng-zorro-antd/drawer';
import { CommonModule } from '@angular/common';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-table-category-detail',
  standalone: true,
  imports: [
    MatButtonModule,
    MatDialogModule,
    NzButtonModule,
    NzDrawerModule,
    NzDescriptionsModule,
    NzToolTipModule,
    NzBadgeModule,
    NzPopconfirmModule,
    CommonModule
  ],
  templateUrl: './table-category-detail.component.html',
  styleUrl: './table-category-detail.component.scss'
})
export class TableCategoryDetailComponent {
  private destroy$ = new Subject<void>();
  language = 'VN';
  @Input() data !: TableCategory;

  constructor(
    private drawerRef: NzDrawerRef,
    private dialog: MatDialog,
    private tableCategoryService: TableCategoryService,
    private toastrService: ToasterService,
    private modal: NzModalService,
    private cdr: ChangeDetectorRef

  ) {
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
  openUpdateDialog() {
    const modalRef = this.modal.create({
      nzTitle: "Cập nhật bàn",
      nzContent: UpdateTableCategoryFormComponent,
      nzData: this.data,
      nzFooter: null
    })
    modalRef.afterClose.asObservable().subscribe(
      result => {
        if (result) {
          this.data = { ...result };
          this.cdr.detectChanges()
        }
      }
    )
  }

  deleteTableCategory(id: string) {
    this.tableCategoryService.deleteTableCategory(id).subscribe(
      (res) => {
        if (res.errors) {
          this.toastrService.error(report.type.error, report.message.error);
          return;
        }
        this.toastrService.success(report.type.success, report.message.success);
        this.drawerRef.close();
      }
    )
  }
}
