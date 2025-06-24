import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {
  Order,
  OrderBodyData,
  OrderDetail,
  OrderDetail2,
} from '../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../shared/services/order/order.service';
import { CustomCurrencyPipe } from '../../../../shared/pipes/customCurrency.pipe';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, CustomCurrencyPipe],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  @Input() filterType = '';
  @Output() refresh = new EventEmitter<OrderDetail2[]>();
  @Output() refresh2 = new EventEmitter<OrderDetail2[]>();
  @Input() language = 'VN'
  @Input() processing = '';
  @Input() order: Order = {
    id: '',
    completedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    finalPrice: 0,
    orderDetails: [],
    paymentedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    paymentMethod: 'TRANSFER',
    discountPrice: 0,
    coupon: 0,
    status: 'UNCHECKED',
    customerId: '',
    table: {
      id: '',
      name: '',
      categoryId: '',
      status: 'UNSET',
    },
    totalPrice: 0,
    user: {
      id: '',
      name: '',
      email: '',
      password: '',
      phone: '',
      role: 'STAFF',
    },
  };
  @Input() orderDetailList: OrderDetail2[] = [];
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
  

  constructor(private orderService: OrderService) {}

  handleDeleteTerm() {
    const newOrderDetailList = this.orderDetailList.filter(
      (f) => f.id !== this.orderDetail?.id,
    );
    localStorage.setItem('orderDetail', JSON.stringify(newOrderDetailList));
    this.refresh2.emit(newOrderDetailList);
  }

  handleDelete() {
    if (!this.orderDetail) {
      return;
    }
    this.orderService.deleteOrderDetail(this.orderDetail.id).subscribe(
      (res) => {
        const newOrderDetailList = this.orderDetailList.filter(
          (f) => f.id !== this.orderDetail?.id,
        );
        this.refresh.emit(newOrderDetailList);
      },
      (err) => {
        console.log(err);
      },
    );
  }
  decrease(orderDetailId: string) {
    this.orderDetailList.map((orderDetail) => {
      if (orderDetail.id === orderDetailId) {
        orderDetail.quantity -= 1;
        orderDetail.totalPrice =
          orderDetail.quantity * orderDetail.productPrice;
      }
    });
    localStorage.setItem('orderDetail', JSON.stringify(this.orderDetailList));

    this.refresh2.emit(this.orderDetailList);
  }
  increase(orderDetailId: string) {
    this.orderDetailList.map((orderDetail) => {
      if (orderDetail.id === orderDetailId) {
        orderDetail.quantity += 1;
        orderDetail.totalPrice =
          orderDetail.quantity * orderDetail.productPrice;
      }
    });
    localStorage.setItem('orderDetail', JSON.stringify(this.orderDetailList));
    this.refresh2.emit(this.orderDetailList);
  }
}
