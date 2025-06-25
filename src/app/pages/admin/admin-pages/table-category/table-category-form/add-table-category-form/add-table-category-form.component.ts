import { Component, Inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TableCategoryService } from '../../../../../../../shared/services/table-category/table-category.service';
import { ToasterService } from '../../../../../../toastr/toaster.service';
import { Dialog } from '@angular/cdk/dialog';
import { Subject } from 'rxjs';
import { Report } from '../../../../../../../shared/interface';
import { report } from '../../../../../../../shared/message/report';
import { TableCategory } from '../../../../../../../shared/interfaces/table-category.interface';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule, NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzDrawerModule, NzDrawerService } from 'ng-zorro-antd/drawer';
import { error } from '../../../../../../../shared/message/error';

@Component({
  selector: 'app-add-table-category-form',
  standalone: true,
  imports: [
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    FormsModule,
    ReactiveFormsModule,
    NzModalModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule,
  ],
  templateUrl: './add-table-category-form.component.html',
  styleUrl: './add-table-category-form.component.scss'
})
export class AddTableCategoryFormComponent {
  constructor(
    private tableCategoryService: TableCategoryService,
    private dialog: MatDialog,
    private toastrService: ToasterService,
    private modal: NzModalRef,
  ) { }

  private destroy$ = new Subject<void>();

  form = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.nullValidator]),
    level: new FormControl(0, [Validators.required, Validators.min(1)]),
  })

  ngOnInit(): void {

  }
  handleSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const name = this.form.value.name;
    const level = this.form.value.level;

    this.tableCategoryService.createTableCategory({ name, level }).subscribe(
      (res) => {
        if (res.errors) {
          res.errors.forEach(err => {
            for (const key in error.tableCategory) {
              const keyErr = key as keyof typeof error.tableCategory;
              if (err === keyErr) {
                this.toastrService.error(report.type.error, report.message.blank, error.tableCategory[keyErr]);
              }
            }
          })
          return;
        }
        if (res.statusCode === 'SUCCESS') {
          this.toastrService.success(report.type.success, report.message.addToList_success);
          this.modal.close();
        }
      }
    );
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  close(): void {
    this.modal.close();
  }
}
