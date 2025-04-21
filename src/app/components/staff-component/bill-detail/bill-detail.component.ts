import { Component, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { Order, OrderBodyData, OrderDetail } from '../../../../shared/interfaces/order.interface';
import { DatePipe } from '@angular/common';
import { Table } from '../../../../shared/interfaces/table.interface';
import { Product } from '../../../../shared/interfaces/product.interface';
import { OrderService } from '../../../../shared/services/order/order.service';
import { Router } from '@angular/router';
import { CustomCurrencyPipe } from '../../../../shared/pipes/customCurrency.pipe';

@Component({
  selector: 'app-bill-detail',
  standalone: true,
  imports: [DatePipe,CustomCurrencyPipe],
  templateUrl: './bill-detail.component.html',
  styleUrl: './bill-detail.component.scss'
})
export class BillDetailComponent {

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

  @Input() listOrderDetail: OrderDetail[] = [];
  
}
