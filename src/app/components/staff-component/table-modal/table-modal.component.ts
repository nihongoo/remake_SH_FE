import { Component, Inject, OnInit } from '@angular/core';
import { Order, OrderDetail } from '../../../../shared/interfaces/order.interface';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatTabsModule } from '@angular/material/tabs';
import { ListOrderDetailComponent } from "./list-order-detail/list-order-detail.component";
import { SubmitBtnComponent } from "./submit-btn/submit-btn.component";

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
    private bottomSheetRef: MatBottomSheetRef<TableModalComponent>) { }
  ngOnInit(): void {
    this.orderDetailList = this.order.orderDetails
    this.setFilterList();
  }
  setFilterList() {
    this.pendingList = this.orderDetailList.filter(f => f.status === "PENDING")
    this.processingList = this.orderDetailList.filter(f => f.status === "PROCESSING")
    this.doneList = this.orderDetailList.filter(f => f.status === "DONE")
  }
  handleRefresh(orderDetailList: OrderDetail[]) {
    this.orderDetailList = orderDetailList
    this.setFilterList();
    this.bottomSheetRef.dismiss()
  }

}
