import { Component, Inject, Input, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Category } from '../../../../../../../shared/interfaces/category.interface';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CategoryService } from '../../../../../../../shared/services/category/category.service';
import { ToasterService } from '../../../../../../toastr/toaster.service';
import { report } from '../../../../../../../shared/message/report';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NZ_MODAL_DATA, NzModalRef } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { error } from '../../../../../../../shared/message/error';

@Component({
  selector: 'app-form-add',
  standalone: true,
  imports: [
    FormsModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule
  ],
  templateUrl: './form-add.component.html',
  styleUrl: './form-add.component.scss'
})
export class FormAddComponent {

  constructor(
    private categoryService: CategoryService,
    private toastrService: ToasterService,
    private modeRef: NzModalRef,
    @Inject(NZ_MODAL_DATA) public allCategory: Category[]
  ) { }
  name_vn = '';
  name_en = '';
  parentId = undefined;
  destination = undefined;
  parentCategory: Category[] = [];
  ngOnInit(): void {
    this.parentCategory = this.allCategory.filter(f => f.category === null);
  }

  addCategory() {
    const addData = {
      name_vn: this.name_vn,
      name_en: this.name_en,
      parentId: this.parentId,
      destination: this.destination
    }

    this.categoryService.addCategory(addData).subscribe(
      (res) => {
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
        if (res.statusCode === 'SUCCESS') {
          this.toastrService.success(report.type.success, report.message.success);
          this.modeRef.close();
        }
      }
    )
  }
  invalid(): boolean {
    if (this.name_vn === '' || this.name_en === '') {
      return true;
    }
    if (this.parentId === undefined && this.destination === undefined) {
      return true;
    }
    return false;
  }
  parentIdChange() {
    this.destination = undefined;
  }
}
