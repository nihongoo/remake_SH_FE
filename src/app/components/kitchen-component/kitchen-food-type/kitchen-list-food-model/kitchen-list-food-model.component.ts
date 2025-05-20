import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  OrderDetail,
  OrderDetailBodyData,
} from '../../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../../shared/services/order/order.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-kitchen-list-food-model',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './kitchen-list-food-model.component.html',
  styleUrl: './kitchen-list-food-model.component.scss',
})
export class KitchenListFoodModelComponent implements OnInit {
  constructor(private orderService: OrderService) {}

  @Output() decreaseQuantity = new EventEmitter();
  @Output() refresh = new EventEmitter<string>();
  @Input() orderDetail: OrderDetail = {
    id: '',
    orderId: '',
    quantity: 0,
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
    totalPrice: 0,
    discount: 0,
    note: undefined,
    status: 'PROCESSING',
    destination: undefined,
  };
  open = '';
  openArrow = '';

  quantityNotDone = 0;

  ngOnInit(): void {
    let quantityString = localStorage.getItem(this.orderDetail.id);
    if (quantityString === null) {
      localStorage.setItem(
        this.orderDetail.id,
        JSON.stringify(this.orderDetail.quantity),
      );
    }
    quantityString = localStorage.getItem(this.orderDetail.id);
    if (quantityString === null) {
      return;
    }
    this.quantityNotDone = JSON.parse(quantityString);
    console.log(this.quantityNotDone);
  }
  handleSubmit(orderDetail: OrderDetail) {
    if (this.quantityNotDone > 1) {
      this.quantityNotDone -= 1;
      this.decreaseQuantity.emit();
      localStorage.setItem(
        this.orderDetail.id,
        JSON.stringify(this.quantityNotDone),
      );
    } else {
      this.decreaseQuantity.emit();
      localStorage.removeItem(this.orderDetail.id);
      const orderDetailBodyData: OrderDetailBodyData = {
        id: orderDetail.id,
        orderId: orderDetail.orderId,
        productId: orderDetail.product.id,
        discount: orderDetail.discount,
        note: orderDetail.note,
        quantity: orderDetail.quantity,
        totalPrice: orderDetail.totalPrice,
        status: 'DONE',
      };
      this.orderService
        .updateOrderDetail(orderDetail.id, orderDetailBodyData)
        .subscribe(
          (res) => {
            this.refresh.emit(orderDetail.id);
          },
          (err) => {
            console.log(err);
          },
        );
    }
  }
  handleClick() {
    if (this.open === '') {
      this.openArrow = 'open-arrow';
      this.open = 'open';
    } else {
      this.open = '';
      this.openArrow = '';
    }
  }
}
