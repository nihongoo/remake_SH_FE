import { Injectable } from '@angular/core';
import {Order, OrderDetail} from "../interfaces/order.interface";
import {Product} from "../interfaces/product.interface";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  constructor(private httpService: HttpClient) {}

  private apiUrl = 'http://localhost:8080/api/order';

  private apiMethod = {
    create: "/create",
    update: "/update",
    delete: "/delete",
    findByStatus : "/findbystatus",
    findById: "/findbyid"
  }

  date: Date = new Date();

  tableId: string = "VIP";

  currentDate: string = "";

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
    completeAt: this.date,
    createAt: this.date,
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
    user: {
      id: '',
      name: '',
      email: '',
      password: '',
      phone: '',
      role: 'STAFF'
    }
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

    // this.httpService.post(this.apiUrl + this.apiMethod.create, orderCreated);

    return orderCreated;
  }

  updateOrder(orderDetail: OrderDetail[]): Order {
    const orderUpdated: Order = {
      ...this.order,
      id: this.orderId,
      orderDetails: orderDetail,
    }

    localStorage.setItem("order", JSON.stringify(orderUpdated));

    // this.httpService.put(this.apiUrl + this.apiMethod.update, orderUpdated);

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
