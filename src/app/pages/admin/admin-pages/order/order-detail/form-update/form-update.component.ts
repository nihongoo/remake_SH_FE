import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Order} from '../../../../../../../shared/interfaces/order.interface';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { OrderService } from '../../../../../../../shared/services/order/order.service';

@Component({
  selector: 'app-form-update',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatDialogModule
  ],
  templateUrl: './form-update.component.html',
  styleUrl: './form-update.component.scss'
})
export class FormUpdateComponent implements OnInit {
  constructor(
    @Inject(MAT_DIALOG_DATA) public order: Order,
    private orderService: OrderService,
    private dialog: MatDialog
  ) { }
  displayedColumns: string[] = ['name', 'quantity', 'total', 'delete'];
  formUpdate: FormGroup = new FormGroup({
    coupon: new FormControl(0)
  })
  quantity: number = 0;
  @Output() dataChange = new EventEmitter();

  ngOnInit(): void {
    this.formUpdate.patchValue({
      coupon: this.order.coupon | 0,
    })
  }
  updateOrder() {
    const finalPrice = this.order.totalPrice - this.formUpdate.value.coupon * this.order.totalPrice / 100;

    const updateBodyOrder = {
      ...this.order,
      tableId: this.order.table.id,
      userId: this.order.user.id,
      coupon: this.formUpdate.value.coupon,
      finalPrice: finalPrice
    }
    this.order.finalPrice = finalPrice;
    this.order.coupon = this.formUpdate.value.coupon;
    this.orderService.updateOrderById(this.order.id, updateBodyOrder).subscribe(
      (res) => {
        console.log(res);
      }
    )

  }
}
