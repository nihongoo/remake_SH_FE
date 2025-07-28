import { Component, OnInit } from '@angular/core';
import { OrderPrefixService } from '../../../../../../../../shared/services/order-prefix/order-prefix.service';
import { Subject } from 'rxjs';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { error } from '../../../../../../../../shared/message/error';
import { report } from '../../../../../../../../shared/message/report';
import { ToasterService } from '../../../../../../../toastr/toaster.service';
import { NzModalRef } from 'ng-zorro-antd/modal';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { notOnlyWhiteSpaceValidator } from '../../../../../../../../shared/validator/text.validator';

@Component({
  selector: 'app-order-prefix-form-add',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    NzInputModule,
    NzButtonModule,
    NzIconModule,
  ],
  templateUrl: './order-prefix-form-add.component.html',
  styleUrl: './order-prefix-form-add.component.scss',
})
export class OrderPrefixFormAddComponent implements OnInit {
  constructor(
    private prefixService: OrderPrefixService,
    private toastrService: ToasterService,
    private modal: NzModalRef,
  ) {}
  private destroy$ = new Subject<void>();

  form = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.nullValidator,
      notOnlyWhiteSpaceValidator(),
    ]),
    brand: new FormControl('', [
      Validators.required,
      Validators.nullValidator,
      notOnlyWhiteSpaceValidator(),
    ]),
  });

  ngOnInit(): void {}

  handleSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const name = this.form.value.name;
    const brand = this.form.value.brand;

    this.prefixService.createOrderPrefix({ name , brand}).subscribe((res) => {
      if (res.errors) {
        res.errors.forEach((err) => {
          for (const key in error.orderPrefix) {
            const keyErr = key as keyof typeof error.orderPrefix;
            if (err === keyErr) {
              this.toastrService.error(
                report.type.error,
                report.message.blank,
                error.orderPrefix[keyErr],
              );
            }
          }
        });
      }
      if (res.statusCode === 'SUCCESS') {
        this.toastrService.success(
          report.type.success,
          report.message.addToList_success,
        );
        this.modal.close(res.data);
      }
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
