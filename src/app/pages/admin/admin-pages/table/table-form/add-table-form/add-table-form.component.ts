import { ChangeDetectionStrategy, Component, Inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TableCategory } from '../../../../../../../shared/interfaces/table-category.interface';
import { ToasterService } from '../../../../../../toastr/toaster.service';
import { TableService } from '../../../../../../../shared/services/table/table.service';
import { Subject } from 'rxjs';
import { Report } from '../../../../../../../shared/interface';
import { report } from '../../../../../../../shared/message/report';
import { NZ_MODAL_DATA, NzModalModule, NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { error } from '../../../../../../../shared/message/error';

@Component({
  selector: 'app-add-table-form',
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
  templateUrl: './add-table-form.component.html',
  styleUrl: './add-table-form.component.scss'
})
export class AddTableFormComponent {
  constructor(
    @Inject(NZ_MODAL_DATA) public tableCategory: TableCategory[],
    private dialog: MatDialog,
    private toastrService: ToasterService,
    private tableService: TableService,
    private modal: NzModalRef,
  ) { }
  private destroy$ = new Subject<void>();

  form = new FormGroup({
    id: new FormControl('', [Validators.required, Validators.nullValidator]),
    name: new FormControl('', [Validators.required, Validators.nullValidator]),
    categoryId: new FormControl('', [Validators.required, Validators.nullValidator]),
  })
  ngOnInit(): void {
  }

  handleSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const id = this.form.value.id;
    const name = this.form.value.name;
    const categoryId = this.form.value.categoryId;
    const status = 'UNSET';

    this.tableService.createTable({ id, name, categoryId, status }).subscribe(
      (res) => {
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
        if (res.statusCode === "SUCCESS") {
          this.toastrService.success(report.type.success, report.message.addToList_success);
          this.modal.close();
          // this.dialog.closeAll();
        }
      })
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  close(): void {
    this.modal.close();
  }
}
