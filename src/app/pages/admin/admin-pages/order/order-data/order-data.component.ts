import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { DatePipe } from '@angular/common';
import { Order } from '../../../../../../shared/interfaces/order.interface';
import { MatDialog } from '@angular/material/dialog';
import { OrderDetailComponent } from '../order-detail/order-detail.component';
import { CustomCurrencyPipe } from '../../../../../../shared/pipes/customCurrency.pipe';
import { NzTableModule, NzTableQueryParams } from 'ng-zorro-antd/table';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { OrderService } from '../../../../../../shared/services/order/order.service';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { report } from '../../../../../../shared/message/report';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzDrawerModule, NzDrawerService } from 'ng-zorro-antd/drawer';

@Component({
  selector: 'app-order-data',
  standalone: true,
  imports: [
    MatTableModule,
    DatePipe,
    CustomCurrencyPipe,
    NzTableModule,
    NzIconModule,
    NzButtonModule,
    NzToolTipModule,
    NzPopconfirmModule,
    NzDrawerModule
  ],
  templateUrl: './order-data.component.html',
  styleUrl: './order-data.component.scss',
})
export class OrderDataComponent implements OnChanges {
  constructor(
    private orderService: OrderService,
    private toastrService: ToasterService,
    private drawerService: NzDrawerService,
  ) { }
  @Input() listOrder?: Order[];
  @Input() done = false;
  @Output() refreshData = new EventEmitter();
  @Output() sortData = new EventEmitter();
  @Output() listChecked = new EventEmitter();
  checked = false;
  loading = false;
  indeterminate = false;
  setOfCheckedId = new Set<string>();

  ngOnChanges(changes: SimpleChanges): void {
    if (this.done) {
      this.setOfCheckedId.clear();
    }
  }
  setSortByAndSortDirection(params: NzTableQueryParams) {
    this.listOrder = undefined;
    let sortBy = '';
    let sortDirection = '';
    params.sort.forEach((sort) => {
      if (sort.value !== null) {
        sortBy = sort.key;
        if (sort.value === 'ascend') {
          sortDirection = 'ASC';
        } else {
          sortDirection = 'DESC';
        }
      }
    });
    this.sortData.emit({ sortBy, sortDirection });
  }
  onItemChecked(id: string, checked: boolean) {
    this.updateCheckedSet(id, checked);
  }

  handleClick(order: Order) {
    const drawerRef = this.drawerService.create({
      nzTitle: 'Chi tiết hoá đơn',
      nzContent: OrderDetailComponent,
      nzWidth: '60%',
      nzContentParams: {
        order: order,
      },
    });
    drawerRef.afterClose.subscribe((result) => {
      this.refreshData.emit();
    });
  }
  updateCheckedSet(id: string, checked: boolean) {
    if (checked && !this.setOfCheckedId.has(id)) {
      this.setOfCheckedId.add(id);
    } else {
      this.setOfCheckedId.delete(id);
    }
    const listCheck: string[] = [];
    this.setOfCheckedId.forEach((value) => {
      listCheck.push(value);
    });
    this.listChecked.emit(listCheck);
  }
  onAllChecked(checked: boolean) {
    this.listOrder?.forEach((o) => {
      this.updateCheckedSet(o.id, checked);
    });
  }
  showSelection() {
    this.listChecked.emit(this.setOfCheckedId);
  }

  deleteOrder(id: string) {
    this.orderService.deleteOrder(id).subscribe((res) => {
      if (res.statusCode === 'SUCCESS') {
        this.toastrService.success(
          report.type.success,
          report.message.addToList_success,
        );
        this.refreshData.emit();
      }
    });
  }
}
