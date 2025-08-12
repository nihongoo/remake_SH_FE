import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { OrderService } from '../../../../../shared/services/order/order.service';
import { OrderBodyData } from '../../../../../shared/interfaces/order.interface';
import { NzModalRef } from 'ng-zorro-antd/modal';
import { TableService } from '../../../../../shared/services/table/table.service';
import { UserService } from '../../../../../shared/services/user/user.service';
import { User } from '../../../../../shared/interfaces/user.interface';
import { error } from '../../../../../shared/message/error';
import { ToasterService } from '../../../../toastr/toaster.service';
import { report } from '../../../../../shared/message/report';
import { Tables } from '../../../../../shared/interface';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { TableBodyData } from '../../../../../shared/interfaces/table.interface';

@Component({
  selector: 'app-add-order',
  standalone: true,
  imports: [
    NzSelectModule,
    ReactiveFormsModule,
    NzButtonModule,
    NzCheckboxModule,
    NzFormModule,
    NzInputModule
  ],
  templateUrl: './add-order.component.html',
  styleUrl: './add-order.component.scss'
})
export class AddOrderComponent implements OnInit {
  form = new FormGroup({
    tableId: new FormControl('', Validators.required),
    userId: new FormControl('', Validators.required),
  })

  tables: Tables[] = [];
  users: User[] = [];

  constructor(
    private orderService: OrderService,
    private modalRef: NzModalRef,
    private tableService: TableService,
    private userService: UserService,
    private toastr: ToasterService
  ) { }

  ngOnInit(): void {
    this.getAllTable();
    this.getAllUser();
  }

  getAllTable() {
    this.tableService.getTableObservable().subscribe(
      res => {
        if (res.errors) {
          this.toastr.error(report.type.error, report.message.blank, 'Lỗi khi tải danh sách bàn!');
          this.tables = [];
        } else {
          this.tables = [];
          res.data.forEach(table => {
            this.tables = [...this.tables, ...table.table].filter(table=> table.status !== 'SET');
          });
        }
      }
    );
  }

  getAllUser() {
    this.userService.getAllUser().subscribe(
      res => {
        if (res.errors) {
          this.toastr.error(report.type.error, report.message.blank, 'Lỗi khi tải danh sách tài khoản!');
          this.users = []
        } else {
          this.users = res.data;
        }
      }
    )
  }

  submitForm() {
    if (this.form.valid) {
      const tableId = this.form.value.tableId as string;
      const userId = this.form.value.userId as string;
      this.orderService.createOrder({
        tableId,
        userId,
        totalPrice: 0,
        finalPrice: 0,
        discountPrice: 0,
        coupon: 0,
        status: 'UNCHECKED',
      } as OrderBodyData).subscribe(
        res => {
          this.modalRef.close();
        },
        err => {
          console.log('err:', err);
        }
      )
    } else {
      this.form.markAsDirty();
    }
  }
}
