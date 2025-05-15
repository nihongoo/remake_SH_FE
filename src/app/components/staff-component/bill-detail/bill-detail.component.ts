import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { Order, OrderBodyData, OrderDetail, OrderDetailBodyData } from '../../../../shared/interfaces/order.interface';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CustomCurrencyPipe } from '../../../../shared/pipes/customCurrency.pipe';
import { OrderDetailComponent } from "./order-detail/order-detail.component";
import { OrderService } from '../../../../shared/services/order/order.service';

@Component({
  selector: 'app-bill-detail',
  standalone: true,
  imports: [DatePipe, CustomCurrencyPipe, FormsModule, OrderDetailComponent],
  templateUrl: './bill-detail.component.html',
  styleUrl: './bill-detail.component.scss'
})
export class BillDetailComponent implements OnChanges {
  updateOrderDetail?: OrderDetail;
  isOpen = false;
  handleOpenModal(orderDetail: OrderDetail) {
    this.isOpen = true;
    this.updateOrderDetail = orderDetail
  }
  closeModal() {
    this.isOpen = false;
    this.updateOrderDetail = undefined;
  }
  @Output() reloadOrder = new EventEmitter();

  newTotalPrice = 0;

  coupond: number = 0;
  @Output() refresh = new EventEmitter<number>()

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
    customerId: "",
    totalPrice: 0,
    finalPrice: 0,
    paymentMethod: "CASH",
    discountPrice: 0,
    createdAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    paymentedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    completedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    status: "CHECKED",
    orderDetails: []
  };
  orderComplete = true;
  newFinalPrice = 0;
  @Input() listOrderDetail: OrderDetail[] = [];
  constructor(private orderService: OrderService) { }
  ngOnChanges(changes: SimpleChanges): void {
    this.newFinalPrice = this.order.finalPrice;
    this.newFinalPrice -= (this.coupond / 100) * this.order.finalPrice;

    let orderComplete = true;
    this.listOrderDetail.forEach(orderDetail => {
      if (orderDetail.status !== "DONE") {
        orderComplete = false;
      }
      this.orderComplete = orderComplete;
    });
    console.log("time",this.order.createdAt);
    
  }
  handleRefresh() {
    this.newFinalPrice = this.order.finalPrice
    this.newFinalPrice -= (this.coupond / 100) * this.order.finalPrice
    this.refresh.emit(this.newFinalPrice);
  }

  handleOpenModalSubmit() {
    this.openModalSubmit.emit()
  }
  handleChangeTotalPrice(orderDetail: OrderDetail | undefined) {
    if (!orderDetail) {
      return;
    }
    const orderDetailUpdate: OrderDetailBodyData = {
      ...orderDetail,
      productId: orderDetail.product.id,
      totalPrice: this.newTotalPrice,
    }
    this.orderService.updateOrderDetail(orderDetail.id, orderDetailUpdate).subscribe(
      (res) => {
        this.orderService.getTotalPrice(this.order.id).subscribe(
          (res) => {
            const orderBodyData: OrderBodyData = {
              ...this.order,
              tableId: this.order.table.id,
              userId: this.order.table.id,
              totalPrice: res.data.totalPrice,
              discountPrice: res.data.discountPrice,
              finalPrice: res.data.totalPrice - res.data.discountPrice
            }
            this.orderService.updateOrderById(this.order.id, orderBodyData).subscribe(
              (res) => {
                this.newFinalPrice = 0;
                this.isOpen = false;
                this.reloadOrder.emit();
              }
            )
          }
        )
      }
    )
  }
}
