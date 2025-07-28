import { Component, OnInit } from '@angular/core';
import { DataComponent } from '../../../components/admin/data/data.component';
import { Order } from '../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../shared/services/order/order.service';
import { FilterBarComponent } from '../../../components/admin/filter-bar/filter-bar.component';
import { ISelect } from '../../../../shared/interface';
import { TableService } from '../../../../shared/services/table/table.service';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';

@Component({
  selector: 'app-order-cashier',
  standalone: true,
  imports: [
    DataComponent,
    FilterBarComponent,
    NzPaginationModule
  ],
  templateUrl: './order-cashier.component.html',
  styleUrl: './order-cashier.component.scss'
})
export class OrderCashierComponent implements OnInit {

  constructor(
    private orderService: OrderService,
    private tableService: TableService
  ) { }
  //params
  currPage = 1;
  pageSize = 25;
  total = 0;
  sortBy = '';
  sortDirrection = '';
  paymentType: string = '';
  table: string = '';
  status: string = '';
  firstTime: string = '';
  secondTime: string = '';
  search: string = '';

  //table header
  listHeader = [
    {
      name: 'Mã hóa đơn',
      collumnKey: 'id',
      canSort: false,
      width: '',
      type: ''
    },
    {
      name: 'Bàn',
      collumnKey: 'table.name',
      canSort: false,
      width: '',
      type: ''
    },
    {
      name: 'Ngày tạo',
      collumnKey: 'createdAt',
      canSort: false,
      width: '',
      type: 'date'
    },
    {
      name: 'Phương thức thanh toán',
      collumnKey: 'paymentMethod',
      canSort: true,
      width: '',
      type: ''
    },
    {
      name: 'Tổng tiền',
      collumnKey: 'totalPrice',
      canSort: true,
      width: '',
      type: 'currency'
    },
    {
      name: 'Khách trả',
      collumnKey: 'finalPrice',
      canSort: true,
      width: '',
      type: 'currency'
    },
  ]

  //optional fiter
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
  listRadio: any[] = [
    {
      name: 'Bàn',
      field: 'table_id',
      data: this.listTableSelect,
    },
    {
      name: 'Phương thức thanh toán',
      field: 'payment',
      data: this.listPaymentSelect,
    },
  ];
  //table action
  actionBtn = [
    'info'
  ]

  //data
  listOrder: Order[] = [];

  //loading
  loading = false;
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
    this.loading = true;
    this.orderService.getOrderPaging(
      this.currPage,
      this.sortBy,
      this.sortDirrection,
      this.pageSize,
      this.status,
      this.table,
      this.paymentType,
      this.firstTime,
      this.secondTime,
      this.search
    ).subscribe(
      res => {
        if (res.errors) {
          this.listOrder = [];
        } else {
          this.listOrder = res.data;
          this.total = res.meta.total
        }
        this.loading = false;
      }
    )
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
  handleSetName(search: string) {
    this.search = search;
    this.getOrderPaging();
  }
  openDetail($event: any) {

  }
}
