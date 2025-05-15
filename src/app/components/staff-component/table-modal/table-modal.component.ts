import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { Order, OrderBodyData, OrderDetail } from '../../../../shared/interfaces/order.interface';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatTabsModule } from '@angular/material/tabs';
import { ListOrderDetailComponent } from "./list-order-detail/list-order-detail.component";
import { SubmitBtnComponent } from "./submit-btn/submit-btn.component";
import { OrderService } from '../../../../shared/services/order/order.service';
import { interval, startWith, Subscription, switchMap } from 'rxjs';
import { WebsocketService } from '../../../../shared/services/websocket/websocket.service';

@Component({
  selector: 'app-table-modal',
  standalone: true,
  imports: [MatTabsModule, ListOrderDetailComponent, SubmitBtnComponent],
  templateUrl: './table-modal.component.html',
  styleUrl: './table-modal.component.scss'
})
export class TableModalComponent implements OnInit,OnDestroy{
  orderDetailList: OrderDetail[] = [];
  pendingList: OrderDetail[] = [];
  processingList: OrderDetail[] = [];
  doneList: OrderDetail[] = [];
  constructor(@Inject(MAT_BOTTOM_SHEET_DATA) public order: Order,
    private bottomSheetRef: MatBottomSheetRef<TableModalComponent>,
    private orderService: OrderService,
    private webSocketService: WebsocketService
  ) { }
  
  ngOnInit(): void {
    this.webSocketService.connect("");
    this.getOrderDetail(this.order.id);
    this.webSocketService.onMessage().subscribe(message => {
      this.getOrderDetail(this.order.id);
    });
  }

  ngOnDestroy(): void {
    // this.webSocketService.disconnect();
  }

  setFilterList() {
    this.pendingList = this.orderDetailList.filter(f => f.status === "PENDING")
    const staff = this.orderDetailList.filter(f => f.status === "PROCESSING" && f.destination === "STAFF")
    const kitchen = this.orderDetailList.filter(f => f.status === "PROCESSING" && f.destination === "KITCHEN")
    this.processingList = [...staff, ...kitchen];
    this.doneList = this.orderDetailList.filter(f => f.status === "DONE")
  }

  getOrderDetail(id: string) {
    this.orderService.getOrderDetail(id).subscribe(
      (res) => {
        this.orderDetailList = res.data;
        this.setFilterList();
      }
    )
  }
  sendMessage() {
    this.webSocketService.sendMessage("orderDetail")
  }
  handleRefresh() {
    this.orderService.getTotalPrice(this.order.id).subscribe(
      (res) => {
        const orderData: OrderBodyData = {
          ...this.order,
          tableId: this.order.table.id,
          userId: this.order.user.id,
          totalPrice: res.data.totalPrice,
          discountPrice: res.data.discountPrice,
          finalPrice: res.data.totalPrice - res.data.discountPrice
        }
        this.orderService.updateOrderById(this.order.id, orderData).subscribe(
          (res) => {
            this.sendMessage()
          }, (err) => {
            console.log(err);
          }

        )

      }
    )

  }

}
