import {Component, Inject, OnInit} from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { Product } from "../../../shared/interfaces/product.interface";
import {OrderService} from "../../../shared/services/order/order.service";
import {Order, OrderDetail} from "../../../shared/interfaces/order.interface";

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent implements OnInit {

  constructor(
    @Inject(MAT_BOTTOM_SHEET_DATA) public product: Product,
    private readonly orderService: OrderService
  ) {}

  date: Date = new Date();

  currentDate: string = "";

  quantity: number = 1;

  tableId: string = "VIP";

  orderId: string = "";

  orderDetailId: string = (Math.floor(Math.random() *10)).toString();

  orderDetailList: OrderDetail[] = [];

  orderDetail: OrderDetail = {
    id: "",
    orderId: "",
    product: {
      id: '',
      name_en: '',
      name_vn: '',
      price: 0,
      status: false,
      category: {
        id: '',
        name_en: '',
        name_vn: ''
      }
    },
    quantity: 0,
    status: "PENDING",
    totalPrice: 0
  }

  order: Order = {
    id: "",
    completedAt: this.date,
    createdAt: this.date,
    finalPrice: 0,
    orderDetails: this.orderDetailList,
    paymentedAt: this.date,
    paymentMethod: "TRANSFER",
    status: "UNCHECKED",
    table: {
      id: '',
      name: '',
      category: 'VIP',
      status: 'UNSET'
    },
    totalPrice: 0,
    discountPrice: 0,
    user: {
      id: '',
      name: '',
      email: '',
      password: '',
      phone: '',
      role: 'STAFF'
    }
  }

  ngOnInit(): void {
    const year = this.date.getFullYear();
    const month = (this.date.getMonth() + 1).toString().padStart(2, '0');
    const day = this.date.getDate().toString().padStart(2, '0');

    this.currentDate = year + month + day;

    this.setCurrentDate(this.currentDate);
  }

  handleQuantityChange(id: string): number {
    if (id == 'minus') {
      if (this.quantity <= 0) {
        return  this.quantity = 0;
      }
      return this.quantity -= 1;
    } else if (id == 'plus') {
      return this.quantity += 1;
    }

    return this.quantity;
  }

  handleClick():void {
    this.createOrderDetail(this.product, this.quantity);
  }

  createOrderDetail(product: Product, quantity: number): OrderDetail {
    const orderDetail: OrderDetail = {
      id: this.orderDetailId,
      orderId: this.orderId,
      product: product,
      quantity: quantity,
      status: "PENDING",
      totalPrice: quantity * product.price
    }

    this.orderDetailList.push(orderDetail);

    if (!this.isAlreadyExisted("order")) {
      this.createOrder(this.orderDetailList);
    }
    else {
      this.updateOrder(this.orderDetailList);
    }

    return this.orderDetail;
  }

  createOrder(orderDetail: OrderDetail[]): Order {
    const orderCreated: Order = {
      ...this.order,
      id: this.orderId,
      orderDetails: orderDetail,
    }
    localStorage.setItem("order", JSON.stringify(orderCreated));

    return orderCreated;
  }

  updateOrder(orderDetail: OrderDetail[]): Order {
    const orderUpdated: Order = {
      ...this.order,
      id: this.orderId,
      orderDetails: orderDetail,
    }
    localStorage.setItem("order", JSON.stringify(orderUpdated));

    return orderUpdated;
  }

  isAlreadyExisted(item: string): boolean {
    if (!localStorage.getItem(item)) {
      return false;
    }
    return true;
  }

  setCurrentDate(date: string) {
    this.currentDate = date;
    this.setOrderId();
  }

  private setOrderId() {
    this.orderId = this.tableId + this.currentDate;
  }
}
