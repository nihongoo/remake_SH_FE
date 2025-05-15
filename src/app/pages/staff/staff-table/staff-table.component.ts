import { Component, OnDestroy, OnInit } from '@angular/core';
import { StaffTableCardComponent } from '../../../components/staff-component/staff-table-card/staff-table-card.component';

import { CategoryTable, Tables } from '../../../../shared/interface';
import { TableService } from '../../../../shared/services/table/table.service';
import { Order, OrderDetail, } from '../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../shared/services/order/order.service';

import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { TableModalComponent } from '../../../components/staff-component/table-modal/table-modal.component';

import { WebsocketService } from '../../../../shared/services/websocket/websocket.service';

@Component({
  selector: 'app-staff-table',
  standalone: true,
  imports: [StaffTableCardComponent],
  templateUrl: './staff-table.component.html',
  styleUrl: './staff-table.component.scss'
})
export class StaffTableComponent implements OnInit, OnDestroy {
  changes = false;
  tableId: string = '';
  order: Order = {
    id: "",
    completedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    customerId: "",
    finalPrice: 0,
    orderDetails: [],
    paymentedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    paymentMethod: "TRANSFER",
    status: "UNCHECKED",
    table: {
      id: '',
      name: '',
      categoryId: '',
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

  orderDetailList: OrderDetail[] = [];
  orderDetailListFilter: OrderDetail[] = [];
  filterButton = 'pending-h';
  constructor(private tableService: TableService,
    private orderService: OrderService,
    private readonly bottomSheet: MatBottomSheet,
    private websocketService: WebsocketService
  ) {

  }

  categoryTableList: CategoryTable[] = [];

  ngOnInit(): void {
    this.getTable()
    this.websocketService.connect("");
    this.websocketService.onMessage().subscribe(message => {
      this.getTable();
    });
  }

  getTable() {
    this.tableService.getTableObservable().subscribe(
      (res) => {
        this.categoryTableList = res.data
      }, (err) => {
        console.log(err); 
      }
    )
  }
  ngOnDestroy(): void {
    this.websocketService.disconnect();
  }
  isModelOpen = false;

  handleTableOnClick(table: Tables) {
    this.orderService.getOrderByTableId(table.id).subscribe(
      (res) => {
        if (res.data !== null) {
          this.order = res.data[0]
          this.orderService.getOrderDetail(res.data[0].id).subscribe(
            (res) => {
              this.orderDetailList = res.data;
              this.order.orderDetails = res.data;
              const ref = this.bottomSheet.open(TableModalComponent, { data: this.order });
            }, (err) => {
              console.log(err);

            }
          )
        }
      }, (err) => {
        console.log(err);

      }
    )
  }
  sendMessage() {
    this.websocketService.sendMessage("orderDetail");
  }


}
