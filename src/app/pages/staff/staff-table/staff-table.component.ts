import { Component, OnDestroy, OnInit } from '@angular/core';
import { StaffTableCardComponent } from '../../../components/staff-component/staff-table-card/staff-table-card.component';

import { CategoryTable, Tables } from '../../../../shared/interface';
import { TableService } from '../../../../shared/services/table/table.service';
import { Order, OrderDetail, } from '../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../shared/services/order/order.service';

import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { TableModalComponent } from '../../../components/staff-component/table-modal/table-modal.component';
import { interval, startWith, Subscription, switchMap } from 'rxjs';

@Component({
  selector: 'app-staff-table',
  standalone: true,
  imports: [StaffTableCardComponent],
  templateUrl: './staff-table.component.html',
  styleUrl: './staff-table.component.scss'
})
export class StaffTableComponent implements OnInit, OnDestroy {
  private pollingSubscription!: Subscription;
  changes = false;
  tableId: string = '';
  order: Order = {
    id: "",
    completedAt: new Date(),
    createdAt: new Date(),
    customerId: "",
    finalPrice: 0,
    orderDetails: [],
    paymentedAt: new Date(),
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
  ) {

  }

  categoryTableList: CategoryTable[] = [];

  ngOnInit(): void {
    this.pollingSubscription = interval(5000) // every 5 seconds
      .pipe(startWith(0), switchMap(() => this.tableService.getTableObservable()))
      .subscribe(response => {
        this.categoryTableList = response.data
      });
  }
  ngOnDestroy(): void {
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
    }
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


}
