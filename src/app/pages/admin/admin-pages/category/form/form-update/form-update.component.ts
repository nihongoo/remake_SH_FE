import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Category, CategoryFormat } from '../../../../../../../shared/interfaces/category.interface';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CategoryService } from '../../../../../../../shared/services/category/category.service';
import { ToasterService } from '../../../../../../toastr/toaster.service';
import { report } from '../../../../../../../shared/message/report';
import { ConfirmComponent } from '../../../../../../components/admin/confirm/confirm.component';

import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NZ_MODAL_DATA, NzModalRef } from 'ng-zorro-antd/modal';
import { error } from '../../../../../../../shared/message/error';

@Component({
  selector: 'app-form-update',
  standalone: true,
  imports: [
    FormsModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule
  ],
  templateUrl: './form-update.component.html',
  styleUrl: './form-update.component.scss',
})
export class FormUpdateComponent implements OnInit {
  constructor(
    @Inject(NZ_MODAL_DATA) public category: CategoryFormat,
    private categoryService: CategoryService,
    private toastrService: ToasterService,
    private modal: NzModalRef,
  ) { }
  name_vn = '';
  name_en = '';
  destination = undefined;
  parent_id = undefined;
  invalid = false;
  ngOnInit(): void {
    this.name_vn = this.category.name_vn;
    this.name_en = this.category.name_en;
    this.destination = this.category.destination;
    this.parent_id = this.category.parentId
  }
  updateCategory() {
    const updateCategory = {
      name_vn: this.name_vn,
      name_en: this.name_en,

      parentId: this.category.parentId,
      destination: this.destination
    }


    this.categoryService
      .updateCategory(this.category.id, updateCategory)
      .subscribe((res) => {
        if (res.errors) {
          res.errors.forEach(err => {
            for (const key in error.category) {
              const keyErr = key as keyof typeof error.category;
              if (err === keyErr) {
                this.toastrService.error(report.type.error, report.message.blank, error.category[keyErr]);
              }
            }
          })
          return;
        }
        this.modal.close(res.data);
        this.toastrService.success(report.type.success, report.message.success);
      });
  }
  validate() {
    let invalid = false;
    if (this.name_vn === '' || this.name_en === '') {
      invalid = true;
    }
    this.invalid = invalid;
  }

  // deleteCategory(id: string) {
  //   const ref = this.dialog.open(ConfirmComponent,
  //     {
  //       data: this.category.name_vn
  //     }
  //   )
  //   ref.afterClosed().subscribe(
  //     result => {
  //       if (result === true) {
  //         this.categoryService.deleteCategory(id).subscribe(
  //           (res) => {
  //             if (res.errors) {
  //               this.toastr.error(report.type.error, report.message.error);
  //               return;
  //             }
  //             this.toastr.success(report.type.success, report.message.success);
  //           }
  //         )
  //       }
  //     }
  //   )
  // }
}
