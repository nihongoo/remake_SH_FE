import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  Order,
  OrderBodyData,
  OrderDetail,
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

  @Input() orderDetail: OrderDetail = {
    id: '',
    orderId: '',
    product: {
      id: '',
      category: {
        id: '',
        name_en: '',
        name_vn: '',
        category: undefined,
        destination: undefined,
      },
      name_en: '',
      name_vn: '',
      price: 0,
      status: true,
      description_en: '',
      description_vn: '',
      image: '',
      unit: undefined,
      weight: undefined,
    },
    quantity: 0,
    status: 'PENDING',
    totalPrice: 0,
    discount: 0,
    note: undefined,
    destination: undefined,
    created_at: new Date(),
    remaining:0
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
    this.updateOrderDetail(this.orderDetail);
  }
  updateOrderDetail(orderDetail: OrderDetail) {
    const orderDetailData: OrderDetailBodyData = {
      ...this.orderDetail,
      productId: this.orderDetail.product.id,
      totalPrice: this.orderDetail.quantity * this.orderDetail.product.price,
    };
    this.orderService
      .updateOrderDetail(orderDetail.id, orderDetailData)
      .subscribe(
        (res) => {
          this.getOrderById(orderDetail.orderId);
        },
        (err) => {
          console.log(err);
        },
      );
  }
  getOrderById(id: string) {
    this.orderService.getOderByIdObservable(id).subscribe(
      (res) => {
        this.updateOrder(res.data.id, res.data);
      },
      (err) => {
        console.log(err);
      },
    );
  }
  updateOrder(id: string, order: Order) {
    this.orderService.getTotalPrice(id).subscribe(
      (res) => {
        const orderUpdate: OrderBodyData = {
          ...order,
          tableId: order.table.id,
          userId: order.user.id,
          totalPrice: res.data.totalPrice,
          discountPrice: res.data.discountPrice,
          finalPrice: res.data.totalPrice - res.data.discountPrice,
        };
        this.orderService.updateOrderById(id, orderUpdate).subscribe(
          (res) => {
            console.log(res);
          },
          (err) => {
            console.log(err);
          },
        );
      },
      (err) => {
        console.log(err);
      },
    );
  }
  openSubmit() {
    this.openSubmitBtn = !this.openSubmitBtn;
  }
  handleSubmit(orderDetail: OrderDetail) {
    const orderDetailBodyData: OrderDetailBodyData = {
      ...orderDetail,
      productId: orderDetail.product.id,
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
