import { ChangeDetectionStrategy, Component, Inject } from '@angular/core';
import { TableCategoryService } from '../../../../../../../shared/services/table-category/table-category.service';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Subject } from 'rxjs';
import { TableCategory } from '../../../../../../../shared/interfaces/table-category.interface';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ToasterService } from '../../../../../../toastr/toaster.service';
import { report } from '../../../../../../../shared/message/report';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NZ_MODAL_DATA, NzModalModule, NzModalRef } from 'ng-zorro-antd/modal';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { error } from '../../../../../../../shared/message/error';

@Component({
  selector: 'app-update-table-category-form',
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
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './update-table-category-form.component.html',
  styleUrl: './update-table-category-form.component.scss'
})
export class UpdateTableCategoryFormComponent {

  constructor(
    @Inject(NZ_MODAL_DATA) public data: any,
    private tableCategoryService: TableCategoryService,
    private toastrService: ToasterService,
    private modal: NzModalRef,
  ) { console.log({ data }) }
  private destroy$ = new Subject<void>();
  tableCategories?: TableCategory;

  form = new FormGroup({
    id: new FormControl('', []),
    name: new FormControl('', [Validators.required, Validators.nullValidator]),
    level: new FormControl(1, [Validators.required, Validators.min(1)]),
  })

  ngOnInit(): void {
    this.tableCategories = this.data;

    this.form.patchValue({
      id: this.tableCategories?.id,
      name: this.tableCategories?.name,
      level: this.tableCategories?.level,
    });
  }

  handleClick() {
    console.log(this.form.value);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const name = this.form.value.name;
    const level = this.form.value.level;

    if (this.tableCategories?.id === undefined || this.tableCategories?.id === null) {
      this.toastrService.error(report.type.error, report.type.error);
      return;
    }
    this.tableCategoryService.updateTableCategory(this.tableCategories?.id, { name, level }).subscribe(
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
        this.toastrService.success(report.type.success, report.message.success);
        this.modal.close(res.data);
      })
  }
  blur(input: HTMLInputElement) {
    input.blur();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  close(): void {
    this.modal.close(this.tableCategories);
  }
}
