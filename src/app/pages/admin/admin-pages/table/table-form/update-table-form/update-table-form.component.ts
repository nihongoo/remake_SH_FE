import { ChangeDetectionStrategy, Component, Inject, Input } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TableService } from '../../../../../../../shared/services/table/table.service';
import { Subject } from 'rxjs';
import { TableWithTableCategory } from '../../../../../../../shared/interfaces/table.interface';
import { TableCategory } from '../../../../../../../shared/interfaces/table-category.interface';
import { NZ_MODAL_DATA, NzModalModule, NzModalRef } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { ToasterService } from '../../../../../../toastr/toaster.service';
import { report } from '../../../../../../../shared/message/report';
import { error } from '../../../../../../../shared/message/error';

@Component({
  selector: 'app-update-table-form',
  standalone: true,
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    FormsModule,
    ReactiveFormsModule,
    NzModalModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './update-table-form.component.html',
  styleUrl: './update-table-form.component.scss'
})
export class UpdateTableFormComponent {
  constructor(
    @Inject(NZ_MODAL_DATA) public data: any,
    private modal: NzModalRef,
    private tableService: TableService,
    private toastrService: ToasterService,
  ) { console.log(this.data) }
  private destroy$ = new Subject<void>();

  form = new FormGroup({
    id: new FormControl('', [Validators.required, Validators.nullValidator]),
    name: new FormControl('', [Validators.required, Validators.nullValidator]),
    categoryId: new FormControl('', [Validators.required, Validators.nullValidator]),
  })

  ngOnInit(): void {

    this.form.patchValue({
      id: this.data.table?.id,
      name: this.data.table?.name,
      categoryId: this.data.table?.category?.id,
    })
  }

  handleClick() {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const id = this.form.value.id;
    const name = this.form.value.name;
    const categoryId = this.form.value.categoryId;
    const status = this.data.table?.status || "UNSET";
    if (!id || !name || !categoryId) {
      this.form.markAllAsTouched();
      return;
    }
    this.tableService.updateTable(this.data.table.id, { id, name, categoryId, status }).subscribe((res) => {

      if (res.errors) {
        res.errors.forEach(err => {
          for (const key in error.table) {
            const keyErr = key as keyof typeof error.table;
            if (err === keyErr) {
              this.toastrService.error(report.type.error, report.message.blank, error.table[keyErr]);
            }
          }
        })
        return;
      }
      this.modal.close(res.data);
      this.toastrService.success(
        report.type.success,
        report.message.success,
      );
    });

  }
  close(): void {
    this.modal.close();
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
