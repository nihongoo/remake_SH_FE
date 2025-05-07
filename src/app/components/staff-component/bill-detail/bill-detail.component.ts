import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import { Order, OrderDetail } from '../../../../shared/interfaces/order.interface';
import { DatePipe } from '@angular/common';

import { CustomCurrencyPipe } from '../../../../shared/pipes/customCurrency.pipe';
import { OrderService } from '../../../../shared/services/order/order.service';

@Component({
  selector: 'app-bill-detail',
  standalone: true,
  imports: [DatePipe,CustomCurrencyPipe],
  templateUrl: './bill-detail.component.html',
  styleUrl: './bill-detail.component.scss'
})
export class BillDetailComponent implements OnChanges{
  

  @Input() isModalOpen = false;
  @Output() openModalSubmit = new EventEmitter();
  @Input() order: Order = {
    id: "",
    table: {
      id: "",
      name: "",
      categoryId: "",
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
  orderComplete = true;
  @Input() listOrderDetail: OrderDetail[] = [];
  ngOnChanges(changes: SimpleChanges): void {
    this.listOrderDetail.forEach(orderDetail => {
      if (orderDetail.status !== "DONE") {
        this.orderComplete = false;
      }
    });
  }
  
  handleOpenModalSubmit() {
    this.openModalSubmit.emit()
  }
}
