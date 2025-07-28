import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Product } from '../../../../../../../shared/interfaces/product.interface';
import { Category } from '../../../../../../../shared/interfaces/category.interface';
import { Subject, takeUntil } from 'rxjs';
import { MenuService } from '../../../../../../../shared/services/menu.service';
import { NZ_MODAL_DATA, NzModalModule, NzModalRef } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { ToasterService } from '../../../../../../toastr/toaster.service';
import { report } from '../../../../../../../shared/message/report';
import { error } from '../../../../../../../shared/message/error';

@Component({
  selector: 'app-update-form',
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
  templateUrl: './update-form.component.html',
  styleUrl: './update-form.component.scss'
})
export class UpdateFormComponent implements OnInit, OnDestroy {

  constructor(
    @Inject(NZ_MODAL_DATA) public data: any,
    private menuService: MenuService,
    private modal: NzModalRef,
    private toastrService: ToasterService,
    private cdr: ChangeDetectorRef
  ) { }
  private destroy$ = new Subject<void>();
  product?: Product;
  categories: Category[] = [];
  category_parent: Category[] = [];
  category_child: Category[] = [];
  haveChild = false;
  selectedFile: File | null = null;
  previewImage: string | ArrayBuffer | null = '';


  form = new FormGroup({
    name_vn: new FormControl('', [Validators.required, Validators.nullValidator]),
    name_en: new FormControl('', [Validators.required, Validators.nullValidator]),
    category: new FormControl('', [Validators.required, Validators.nullValidator]),
    category_child: new FormControl('', [Validators.nullValidator]),
    description_vn: new FormControl('', [Validators.nullValidator]),
    description_en: new FormControl('', [Validators.nullValidator]),
    price: new FormControl(1, [Validators.required, Validators.min(1)]),
    unit: new FormControl(0),
    weight: new FormControl(''),
    status: new FormControl(false)
  })

  ngOnInit(): void {
    this.product = this.data.product;
    this.categories = this.data.categories;

    this.form.patchValue({
      name_vn: this.product?.name_vn,
      name_en: this.product?.name_en,
      category: this.product?.category.id,
      description_vn: this.product?.description_vn,
      description_en: this.product?.description_en,
      price: this.product?.price,
      unit: this.product?.unit,
      weight: this.product?.weight,
      status: this.product?.status
    });

  }

  handleClick() {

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
    const status = this.form.value.status;
    const updateData = { name_en, name_vn, description_en, description_vn, category_id, price, unit, weight, image, status }
    const formData = new FormData();
    formData.append('data', JSON.stringify(updateData));
    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }


    this.menuService.updateProduct(this.data.product.id, formData).subscribe(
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
        this.modal.close(res.data);
        this.toastrService.success(report.type.success, report.message.success);
      }
    )
  }

  changeCategory() {
    this.form.patchValue({ category_child: '' });
  }
  onFileChange(event: any) {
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
    this.modal.close(this.product);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
