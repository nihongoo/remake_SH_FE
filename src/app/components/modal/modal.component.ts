import {Component, Inject, OnInit} from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { Product } from "../../../shared/interfaces/product.interface";
import {OrderService} from "../../../shared/services/order/order.service";
import {Order, OrderDetail} from "../../../shared/interfaces/order.interface";
import { ActivatedRoute } from '@angular/router';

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
    private readonly orderService: OrderService,
    private route: ActivatedRoute
  ) {}

  date: Date = new Date();

  currentDate: string = "";

  quantity: number = 1;

  tableId: string = "";

  orderId: string = "";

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
    const time = this.date.getTime().toString()
    this.tableId = this.route.snapshot.queryParamMap.get('tableId')|| "";

    this.currentDate = year + month + day + time;

    this.setCurrentDate(this.currentDate);
    if (!this.isAlreadyExisted("orderDetail")) {
      localStorage.setItem("orderDetail", JSON.stringify([]));
    }
    if (!this.isAlreadyExisted("orderId")) {
      localStorage.setItem("orderId", this.orderId);
    }
    if (!this.isAlreadyExisted("tableId")) {
      localStorage.setItem("tableId",this.tableId)
    }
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

  handleClick(): void {
    const tableId = localStorage.getItem('tableId');
    if (tableId !== null && tableId !== "" ) {
      this.createOrderDetail(this.product, this.quantity);
    } else {
      console.log("required tableID");
    }
  }

  createOrderDetail(product: Product, quantity: number) {
    const listString = localStorage.getItem("orderDetail");
    const orderId = localStorage.getItem("orderId");
    if (listString===null||orderId===null) {
      return;
    }
    const list = JSON.parse(listString);
    this.orderDetailList = list;
    
    let isProductExist = false;
    this.orderDetailList.map((orderDetail) => {
      if (orderDetail.product.id === product.id) {
        isProductExist = true;
        return;
      }
    })
    if (!isProductExist) {
      
      const orderDetailId = Date.now().toString();
      const orderDetail: OrderDetail = {
        id: orderDetailId,
        orderId: orderId,
        product: product,
        quantity: quantity,
        status: "PENDING",
        totalPrice: quantity * product.price
      }
  
      this.orderDetailList.push(orderDetail);
      localStorage.setItem("orderDetail", JSON.stringify(this.orderDetailList));
    } else {
      this.orderDetailList.map(orderDetail => {
        if (orderDetail.product.id === product.id) {
          orderDetail.quantity += quantity
          orderDetail.totalPrice = orderDetail.quantity*product.price
        }
      })
      localStorage.setItem("orderDetail", JSON.stringify(this.orderDetailList));
      
    }
    
    console.log(this.orderDetailList);
    
  }

  // createOrder(orderDetail: OrderDetail[]) {
  //   this.tableId = this.route.snapshot.queryParamMap.get('tableId') || "";
  // }

  // updateOrder(orderDetail: OrderDetail[]): Order {
  //   const orderUpdated: Order = {
  //     ...this.order,
  //     id: this.orderId,
  //     orderDetails: orderDetail,
  //   }
  //   localStorage.setItem("order", JSON.stringify(orderUpdated));

  //   return orderUpdated;
  // }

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
    this.tableId = this.route.snapshot.queryParamMap.get('tableId')||""
    this.orderId = this.tableId + this.currentDate;
  }
}
