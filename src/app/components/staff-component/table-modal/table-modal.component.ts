import { Component, Inject, OnInit } from '@angular/core';
import { Order, OrderBodyData, OrderDetail } from '../../../../shared/interfaces/order.interface';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatTabsModule } from '@angular/material/tabs';
import { ListOrderDetailComponent } from "./list-order-detail/list-order-detail.component";
import { SubmitBtnComponent } from "./submit-btn/submit-btn.component";
import { OrderService } from '../../../../shared/services/order/order.service';

@Component({
  selector: 'app-table-modal',
  standalone: true,
  imports: [MatTabsModule, ListOrderDetailComponent, SubmitBtnComponent],
  templateUrl: './table-modal.component.html',
  styleUrl: './table-modal.component.scss'
})
export class TableModalComponent implements OnInit {
  orderDetailList: OrderDetail[] = [];
  pendingList: OrderDetail[] = [];
  processingList: OrderDetail[] = [];
  doneList: OrderDetail[] = [];
  constructor(@Inject(MAT_BOTTOM_SHEET_DATA) public order: Order,
    private bottomSheetRef: MatBottomSheetRef<TableModalComponent>,private orderService: OrderService) { }
  ngOnInit(): void {
    this.orderDetailList = this.order.orderDetails    
    this.setFilterList();
  }
  setFilterList() {
    this.pendingList = this.orderDetailList.filter(f => f.status === "PENDING")
    console.log("pending",this.pendingList);
    this.processingList = this.orderDetailList.filter(f => f.status === "PROCESSING")
    this.doneList = this.orderDetailList.filter(f => f.status === "DONE")
  }
  handleRefresh(orderDetailList: OrderDetail[]) {
    this.orderDetailList = orderDetailList;
    let total = 0;
    let discount = 0;
    orderDetailList.map(orderDetail => {
      if (orderDetail.discount) {
        discount += orderDetail.discount
      }
      total += orderDetail.totalPrice
    })
    const orderData: OrderBodyData = {
      ...this.order,
      tableId: this.order.table.id,
      userId: this.order.user.id,
      totalPrice: total,
      discountPrice: discount,
      finalPrice: total - discount
    }
    this.orderService.updateOrderById(this.order.id, orderData).subscribe(
      (res) => {
        console.log("res order",res);
        
      }, (err) => {
        console.log(err);
      }

    )
    this.setFilterList();
  }

}
