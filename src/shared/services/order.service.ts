import { Injectable } from '@angular/core';
import {Order, OrderDetail} from "../interfaces/order.interface";
import {Product} from "../interfaces/product.interface";

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  constructor() { }

  date: Date = new Date();

  tableId: string = "VIP";

  orderId: string = this.tableId + this.date.toString();

  orderDetailId: string = (Math.floor(Math.random() *10)).toString();

  ordersDetail: OrderDetail[] = [];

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
    completeAt: this.date,
    createAt: this.date,
    finalPrice: 0,
    orderDetails: this.ordersDetail,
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
    user: {
      id: '',
      name: '',
      email: '',
      password: '',
      phone: '',
      role: 'STAFF'
    }
  }

  getOrderDetail() {
    return this.orderDetail;
  }

  setOrderDetail(orderDetail: OrderDetail) {
    return this.orderDetail = orderDetail;
  }

  getOrder(id: string) {
    return this.order;
  }

  setOrder(order: Order) {
    return this.order = order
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

    this.orderDetail = orderDetail;

    console.log("create this.orderDetail: ", this.orderDetail);

    return this.orderDetail;
  }

  // updateOrderDetail(data: ): OrderDetail {
  //   return;
  // }

  deleteOrderDetail(id: string) {

  }

  createOrder(orderDetail: OrderDetail): Order {
    this.ordersDetail.push(orderDetail);

    const order: Order = {
      id: this.orderId,
      completeAt: this.date,
      createAt: this.date,
      finalPrice: 0,
      orderDetails: this.ordersDetail,
      paymentedAt: this.date,
      paymentMethod: "TRANSFER",
      status: "UNCHECKED",
      table: {
        id: this.tableId,
        name: 'VIP TEST',
        category: 'VIP',
        status: 'SET'
      },
      totalPrice: 0,
      user: {
        id: '',
        name: '',
        email: '',
        password: '',
        phone: '',
        role: 'STAFF'
      }
    }

    // localStorage.setItem()

    return this.order;
  }

  // updateOrder(): Order {
  //
  //   return ;
  // }

  isOrderAlreadyCreated(order: Order): boolean {
    if (!order) {
      return false;
    }
    return true;
  }
}
