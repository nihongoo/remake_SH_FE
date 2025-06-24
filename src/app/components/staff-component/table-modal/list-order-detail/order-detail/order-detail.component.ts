import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  Order,
  OrderBodyData,
  OrderDetail,
  OrderDetail2,
  OrderDetailBodyData,
} from '../../../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../../../shared/services/order/order.service';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.scss',
})
export class OrderDetailComponent {
  
  openSubmitBtn = false;

  disableQuantity = false;

  @Input() orderDetail: OrderDetail2 = {
    id: "",
    created_at: new Date(),
    destination: "",
    orderId: "",
    productId: "",
    productNameEn: "",
    productNameVn: "",
    productPrice: 0,
    quantity: 0,
    remaining: 0,
    status: "PENDING",
    totalPrice: 0,
    discount: 0,
    note: "",
  };
  @Output() refresh = new EventEmitter();
  popUpOpen = true;

  constructor(private orderService: OrderService) {}

  removeOrderDetail() {
    if (!this.orderDetail) {
      return;
    }
    this.orderService.deleteOrderDetail(this.orderDetail?.id).subscribe(
      (res) => {
        this.closePopUp();
        this.refresh.emit();
      },
      (err) => {
        console.log(err);
      },
    );
  }
  popUp() {
    this.popUpOpen = false;
  }
  closePopUp() {
    this.popUpOpen = true;
  }
  handleChangeQuantity(change: string) {
    if (change === 'minus') {
      if (this.orderDetail.quantity <= 1) {
        this.disableQuantity = true;
      } else {
        this.orderDetail.quantity--;
      }
    } else {
      this.orderDetail.quantity++;
      this.disableQuantity = false;
    }
    this.orderDetail.remaining = this.orderDetail.quantity;
    this.updateOrderDetail(this.orderDetail);
  }
  updateOrderDetail(orderDetail: OrderDetail2) {
    const orderDetailData: OrderDetail2 = {
      ...this.orderDetail,
      productId: this.orderDetail.productId,
      totalPrice: this.orderDetail.quantity * this.orderDetail.productPrice
    };
    this.orderService
      .updateOrderDetail(orderDetail.id, orderDetailData)
      .subscribe(
        (res) => {
          if (res.errors) {
            console.log(res.errors);
            return
          }
        }
      );
  }
  openSubmit() {
    this.openSubmitBtn = !this.openSubmitBtn;
  }
  handleSubmit(orderDetail: OrderDetail2) {
    const orderDetailBodyData: OrderDetail2 = {
      ...orderDetail,
      productId: orderDetail.productId,
      status: 'DONE',
    };
    this.orderService
      .updateOrderDetail(orderDetail.id, orderDetailBodyData)
      .subscribe(
        (res) => {
          this.refresh.emit();
        },
        (err) => {
          console.log(err);
        },
      );
  }
}
