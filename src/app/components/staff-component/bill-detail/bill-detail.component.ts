import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Order, OrderBodyData, OrderDetail } from '../../../../shared/interfaces/order.interface';
import { DatePipe } from '@angular/common';
import { Table } from '../../../../shared/interfaces/table.interface';
import { Product } from '../../../../shared/interfaces/product.interface';
import { OrderService } from '../../../../shared/services/order/order.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bill-detail',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './bill-detail.component.html',
  styleUrl: './bill-detail.component.scss'
})
export class BillDetailComponent implements OnChanges {

  @Input() order: Order = {
    id: "",
    table: {
      id: "",
      name: "",
      category: "NORMAL",
      status: "UNSET"
    },
    user: {
      id: "",
      email: "",
      name: "",
      password: "",
      phone: "",
      role: "STAFF"
    },
    totalPrice: 0,
    finalPrice: 0,
    paymentMethod: "CASH",
    discountPrice: 0,
    createdAt: new Date,
    paymentedAt: new Date,
    completedAt: new Date,
    status: "CHECKED",
    orderDetails: []
  };

  table: Table = {
    id: "",
    name: "",
    category: "NORMAL",
    status: "UNSET"
  }

  listOrderDetail: OrderDetail[] = [];

  orderDetail: OrderDetail = {
    id: "",
    orderId: "",
    product: {
      id: "",
      category: {
        id: "",
        name_en: "",
        name_vn: "",
        category: undefined
      },
      name_en: "",
      name_vn: "",
      price: 0,
      status: true,
      description_en: "",
      description_vn: "",
      image: "",
      unit: 0,
      weight: ""
    },
    quantity: 0,
    totalPrice: 0,
    note: "",
    status: 'PROCESSING'
  }


  constructor(private orderService: OrderService, private router: Router) { }

  ngOnChanges(changes: SimpleChanges): void {
    this.table = this.order.table;
    console.log("order:", this.order);
    if (this.order.id !== "") {
      this.orderService.getOrderDetail(this.order.id).subscribe(
        (res) => {
          this.listOrderDetail = res.data;    
        }
      )
    }
  }
}
