import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Subject, takeUntil } from 'rxjs';
import { Category } from '../../../../../../../shared/interfaces/category.interface';
import { MenuService } from '../../../../../../../shared/services/menu.service';
import { ToasterService } from '../../../../../../toastr/toaster.service';
import { Report } from '../../../../../../../shared/interface';
import { report } from '../../../../../../../shared/message/report';
import { Dialog } from '@angular/cdk/dialog';
import { NZ_MODAL_DATA, NzModalModule, NzModalRef } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { error } from '../../../../../../../shared/message/error';

@Component({
  selector: 'app-add-form',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    NzModalModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './add-form.component.html',
  styleUrl: './add-form.component.scss'
})
export class AddFormComponent implements OnInit, OnDestroy {

  constructor(
    @Inject(NZ_MODAL_DATA) public category: Category[],
    private menuService: MenuService,
    private toastrService: ToasterService,
    private dialog: MatDialog,
    private modal: NzModalRef,
    private cdr: ChangeDetectorRef
  ) {
  }
  private destroy$ = new Subject<void>();
  category_parent: Category[] = [];
  category_child: Category[] = [];
  haveChild = false;
  selectedFile: File | null = null;
  previewImage: string|ArrayBuffer|null = '';

  form = new FormGroup({
    name_vn: new FormControl('', [Validators.required, Validators.nullValidator]),
    name_en: new FormControl('', [Validators.required, Validators.nullValidator]),
    category: new FormControl('', [Validators.required, Validators.nullValidator]),
    description_vn: new FormControl('', [Validators.nullValidator]),
    description_en: new FormControl('', [Validators.nullValidator]),
    price: new FormControl(1, [Validators.required, Validators.min(1)]),
    unit: new FormControl(0),
    weight: new FormControl('')
  })

  ngOnInit(): void {
    this.form.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(val => {
        if (!val.price) {
          val.price = 0;
        }
        if (!val.unit) {
          val.unit = 0;
        }
      })
  }
  handleSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const name_vn = this.form.value.name_vn;
    const name_en = this.form.value.name_en;
    const description_vn = this.form.value.description_vn;
    const description_en = this.form.value.description_en;
    const categoryId = this.form.value.category;
    const price = this.form.value.price;
    let unit = 0;
    if (this.form.value.unit) {
      unit = this.form.value.unit;
    }
    let weight = '';
    if (this.form.value.weight) {
      weight = this.form.value.weight
    }
    const image = '';
    const status = true;
    this.menuService.createProduct({ name_en, name_vn, description_en, description_vn, categoryId, price, unit, weight, image, status }).subscribe(
      (res) => {
        if (res.errors) {
          res.errors.forEach(err => {
            for (const key in error.food) {
              const keyErr = key as keyof typeof error.food;
              if (err === keyErr) {
                this.toastrService.error(report.type.error, report.message.blank, error.food[keyErr]);
              }
            }
          })
          return;
        }
        this.toastrService.success(report.type.success, report.message.addToList_success);
        this.modal.close();
        this.dialog.closeAll();

      }
    )

  }
  handleSubmitWithFile() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const name_vn = this.form.value.name_vn;
    const name_en = this.form.value.name_en;
    const description_vn = this.form.value.description_vn;
    const description_en = this.form.value.description_en;
    const category_id = this.form.value.category;
    const price = this.form.value.price;
    let unit = 0;
    if (this.form.value.unit) {
      unit = this.form.value.unit;
    }
    let weight = '';
    if (this.form.value.weight) {
      weight = this.form.value.weight
    }
    const image = '';
    const status = true;
    const body = {
      name_vn,
      name_en,
      description_vn,
      description_en,
      category_id,
      price,
      unit,
      weight,
      status
    }
    const formData = new FormData();
    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }
    formData.append('data', JSON.stringify(body));
    this.menuService.createProduct(
      formData
    ).subscribe(
      (res) => {
        if (res.errors) {
          res.errors.forEach(err => {
            for (const key in error.food) {
              const keyErr = key as keyof typeof error.food;
              if (err === keyErr) {
                this.toastrService.error(report.type.error, report.message.blank, error.food[keyErr]);
              }
            }
          })
          return;
        }
        this.toastrService.success(report.type.success, report.message.addToList_success);
        this.modal.close();
        this.dialog.closeAll();

      }
    )

  }

  onFileChange(event:any) {
    const file = event.target.files[0];
    if (!file) {
      return;
    }
    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
      this.previewImage = reader.result;
      this.cdr.detectChanges();
    }
    reader.readAsDataURL(file);
  }


  close(): void {
    this.modal.close();
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
