import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../../../../shared/services/order/order.service';
import { Order } from '../../../../../shared/interfaces/order.interface';
import { OrderDataComponent } from './order-data/order-data.component';
import { ISelect } from '../../../../../shared/interface';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { TableService } from '../../../../../shared/services/table/table.service';
import { FilterBarComponent } from '../../../../components/admin/filter-bar/filter-bar.component';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { ToasterService } from '../../../../toastr/toaster.service';
import { report } from '../../../../../shared/message/report';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { OrderQrComponent } from './order-qr/order-qr.component';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [
    OrderDataComponent,
    MatPaginatorModule,
    FilterBarComponent,
    NzPaginationModule,
    NzButtonModule,
    NzModalModule,
  ],
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss',
})
export class OrderComponent implements OnInit {
  listOrder: Order[] = [];
  listPaymentSelect: ISelect[] = [
    {
      name: 'Tiền mặt',
      value: 'CASH',
      col: '6',
    },
    {
      name: 'Chuyển khoản',
      value: 'TRANSFER',
      col: '6',
    },
    {
      name: 'Quẹt thẻ',
      value: 'CREDIT',
      col: '6',
    },
    {
      name: 'Ghi nợ',
      value: 'DEBIT',
      col: '6',
    },
  ];
  listTableSelect: ISelect[] = [];
  listStatusSelect: ISelect[] = [
    {
      name: 'Chưa xác nhận',
      value: 'UNCHECKED',
      col: '6',
    },
    {
      name: 'Đã xác nhận',
      value: 'CHECKED',
      col: '6',
    },
  ];
  listRadio: any[] = [
    {
      name: 'Bàn',
      field: 'table_id',
      data: this.listTableSelect,
    },
    {
      name: 'Trạng thái',
      field: 'status',
      data: this.listStatusSelect,
    },
    {
      name: 'Phương thức thanh toán',
      field: 'payment',
      data: this.listPaymentSelect,
    },
  ];
  currPage: number = 1;
  pageSize: number = 25;
  totalOrder: number = 0;
  paymentType: string = '';
  status: string = '';
  table: string = '';
  firstTime: string = '';
  secondTime: string = '';
  search: string = '';
  sortBy: string = '';
  sortDirection: string = '';
  listChecked: string[] = [];
  done = false;

  constructor(
    private orderService: OrderService,
    private tableService: TableService,
    private toastrService: ToasterService,
    private modal: NzModalService,
  ) {}
  ngOnInit(): void {
    this.tableService.getTableObservable().subscribe((res) => {
      res.data.forEach((table) => {
        table.table.forEach((t) => {
          const pairTable = {
            name: t.name,
            value: t.id,
            col: '6',
          };
          this.listTableSelect.push(pairTable);
        });
      });
    });
    this.getOrderPaging();
  }
  getOrderPaging() {
    this.orderService
      .getOrderPaging(
        this.currPage,
        this.sortBy,
        this.sortDirection,
        this.pageSize,
        this.status,
        this.table,
        this.paymentType,
        this.firstTime,
        this.secondTime,
        this.search,
      )
      .subscribe((res) => {
        if (res.errors) {
          this.listOrder = [];
          this.totalOrder = 0;
        } else {
          this.listOrder = res.data;
          this.totalOrder = res.meta.total;
        }
      });
  }
  handleSetName(search: string = '') {
    this.search = search;
    this.getOrderPaging();
  }
  handlePage() {
    this.getOrderPaging();
  }
  setDateValue(date: any) {
    console.log(date);

    if (!date.start || !date.end) {
      this.firstTime = '';
      this.secondTime = '';
      this.getOrderPaging();
    } else {
      this.firstTime = this.convertFormatTime(date.start);
      this.secondTime = this.convertFormatTime(date.end);
      this.getOrderPaging();
    }
  }
  convertFormatTime(time: Date): string {
    const day = String(time.getDate()).padStart(2, '0');
    const month = String(time.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    const year = time.getFullYear();
    return `${day}/${month}/${year}`;
  }
  setDataFilter($event: any) {
    if ($event.field === 'payment') {
      this.paymentType = $event.value;
    }
    if ($event.field === 'table_id') {
      this.table = $event.value;
    }
    if ($event.field === 'status') {
      this.status = $event.value;
    }
    this.getOrderPaging();
  }
  setSortData($event: any) {
    this.sortBy = $event.sortBy;
    this.sortDirection = $event.sortDirection;
    this.getOrderPaging();
  }

  handleUpdate(listChecked: any) {
    this.listChecked = listChecked;
  }

  deleteMany() {
    this.done = true;
    this.orderService.deleteManyOrders(this.listChecked).subscribe((res) => {
      if (res.errors) {
        return;
      }
      if (res.data.failed > 0) {
        this.toastrService.info(
          report.type.info,
          report.message.success,
          `${res.data.success}/${res.data.success + res.data.failed}`,
        );
      } else {
        this.toastrService.success(report.type.success, report.message.success);
      }
      this.listChecked = [];
      this.done = false;
      this.getOrderPaging();
    });
  }
  openQrModal() {
    const modalRef = this.modal.create({
      nzTitle: 'Mã Qr thanh toán',
      nzContent: OrderQrComponent,
      nzFooter: null,
      nzClosable: true,
    });
  }
}
