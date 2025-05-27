import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {
  Order,
  OrderBodyData,
  OrderDetail,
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
  @Output() refresh = new EventEmitter<OrderDetail[]>();
  @Output() refresh2 = new EventEmitter<OrderDetail[]>();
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
  @Input() orderDetailList: OrderDetail[] = [];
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
      description_en: '',
      description_vn: '',
      image: undefined,
      unit: undefined,
      weight: undefined,
      status: true,
    },
    quantity: 0,
    totalPrice: 0,
    discount: undefined,
    note: undefined,
    status: 'PENDING',
    destination: undefined,
    created_at: new Date(),
    remaining: 0
  };
  

  constructor(private orderService: OrderService) {}

  handleDeleteTerm() {
    const newOrderDetailList = this.orderDetailList.filter(
      (f) => f.id !== this.orderDetail.id,
    );
    localStorage.setItem('orderDetail', JSON.stringify(newOrderDetailList));
    this.refresh2.emit(newOrderDetailList);
  }

  handleDelete() {
    this.orderService.deleteOrderDetail(this.orderDetail.id).subscribe(
      (res) => {
        const newOrderDetailList = this.orderDetailList.filter(
          (f) => f.id !== this.orderDetail.id,
        );
        this.updateOrder(this.order, newOrderDetailList);
      },
      (err) => {
        console.log(err);
      },
    );
  }

  updateOrder(order: Order, orderDetailList: OrderDetail[]) {
    let total = 0;
    let discount = 0;
    orderDetailList.map((orderDetail) => {
      if (orderDetail.discount) {
        discount += orderDetail.discount;
      }
      total += orderDetail.totalPrice;
    });
    const orderBodyData: OrderBodyData = {
      id: order.id,
      tableId: order.table.id,
      userId: order.user.id,
      totalPrice: total,
      discountPrice: discount,
      coupon: order.coupon,
      finalPrice: total - discount,
      paymentMethod: order.paymentMethod,
      createdAt: order.createdAt,
      paymentedAt: order.paymentedAt,
      completedAt: order.completedAt,
      customerId: '0123456789',
      status: order.status,
    };
    this.orderService
      .updateOrderById(orderBodyData.id, orderBodyData)
      .subscribe(
        (res) => {
          this.refresh.emit(orderDetailList);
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
          orderDetail.quantity * orderDetail.product.price;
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
          orderDetail.quantity * orderDetail.product.price;
      }
    });
    localStorage.setItem('orderDetail', JSON.stringify(this.orderDetailList));
    this.refresh2.emit(this.orderDetailList);
  }
}
