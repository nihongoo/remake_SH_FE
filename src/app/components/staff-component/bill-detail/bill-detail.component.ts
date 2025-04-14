import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Order, OrderDetail } from '../../../../shared/interfaces/order.interface';
import { DatePipe } from '@angular/common';
import { Table } from '../../../../shared/interfaces/table.interface';
import { Product } from '../../../../shared/interfaces/product.interface';

@Component({
  selector: 'app-bill-detail',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './bill-detail.component.html',
  styleUrl: './bill-detail.component.scss'
})
export class BillDetailComponent implements OnChanges{
  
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
    createAt: new Date,
    paymentedAt: new Date,
    completeAt: new Date,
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
    discount: undefined,
    totalPrice: 0,
    note: "",
    status: 'PROCESSING'
  }
  

  discount = 0;

  ngOnChanges(changes: SimpleChanges): void {
    changes['order'];
    
    this.table = this.order.table;
    this.listOrderDetail = this.order.orderDetails

    this.listOrderDetail.forEach(detail => {
      if (detail.discount) {
        this.discount += detail.discount;
      }
    });
    
  }
}
