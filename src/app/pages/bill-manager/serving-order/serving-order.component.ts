import { Component, EventEmitter, Output } from '@angular/core';
import { DataComponent } from '../../../components/admin/data/data.component';
import { FilterBarComponent } from '../../../components/admin/filter-bar/filter-bar.component';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { OrderService } from '../../../../shared/services/order/order.service';
import { TableService } from '../../../../shared/services/table/table.service';
import { ISelect } from '../../../../shared/interface';
import { Order } from '../../../../shared/interfaces/order.interface';
import { NzDrawerService } from 'ng-zorro-antd/drawer';
import { OrderDetailComponent } from '../../admin/admin-pages/order/order-detail/order-detail.component';
import { UpdateMenuComponent } from '../form/update-menu/update-menu.component';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { AddOrderComponent } from '../form/add-order/add-order.component';
import { ToasterService } from '../../../toastr/toaster.service';
import { report } from '../../../../shared/message/report';

@Component({
  selector: 'app-serving-order',
  standalone: true,
  imports: [
    DataComponent,
    FilterBarComponent,
    NzPaginationModule,
    NzModalModule,
    NzButtonModule,
    NzIconModule
  ],
  templateUrl: './serving-order.component.html',
  styleUrl: './serving-order.component.scss'
})
export class ServingOrderComponent {
  constructor(
    private orderService: OrderService,
    private tableService: TableService,
    private drawerService: NzDrawerService,
    private modalService: NzModalService,
    private toastr: ToasterService
  ) { }
  //param
  currPage = 1;
  pageSize = 25;
  total = 0;
  sortBy = '';
  sortDirrection = '';
  paymentType: string = '';
  table: string = '';
  status: string = 'UNCHECKED';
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
      type: '',
    },
    {
      name: 'Bàn',
      collumnKey: 'table.name',
      canSort: false,
      width: '',
      type: '',
    },
    {
      name: 'Ngày tạo',
      collumnKey: 'createdAt',
      canSort: false,
      width: '',
      type: 'date',
    },
    {
      name: 'Phương thức thanh toán',
      collumnKey: 'paymentMethod',
      canSort: true,
      width: '',
      type: '',
    },
    {
      name: 'Tổng tiền',
      collumnKey: 'totalPrice',
      canSort: true,
      width: '',
      type: 'currency',
    },
    {
      name: 'Khách trả',
      collumnKey: 'finalPrice',
      canSort: true,
      width: '',
      type: 'currency',
    },
  ];

  //optional filter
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
    }
  ];
  //table action
  actionBtn = ['info', 'update', 'delete'];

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
    this.orderService
      .getOrderPaging(
        this.currPage,
        this.sortBy,
        this.sortDirrection,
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
        } else {
          this.listOrder = res.data;
          this.total = res.meta.total;
        }
        this.loading = false;
      });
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
  openDetail(order: Order) {
    const drawerRef = this.drawerService.create({
      nzTitle: 'Chi tiết hoá đơn',
      nzContent: OrderDetailComponent,
      nzWidth: '60%',
      nzContentParams: {
        order: order,
      },
    });
    drawerRef.afterClose.subscribe((result) => {
      this.getOrderPaging();
    });
  }
  handleEdit(order: Order) {
    const modal = this.modalService.create({
      nzTitle: 'Cập nhật hóa đơn',
      nzContent: UpdateMenuComponent,
      nzWidth: 'fit-content',
      nzData: order
    });
    modal.afterClose.asObservable().subscribe(
      result => {
        this.getOrderPaging();
      }
    )
  }
  handleSort($event: any) {
    this.sortBy = $event.sortBy;
    this.sortDirrection = $event.sortDirrection;
    this.getOrderPaging();
  }

  openAddOrderForm() {
    const addForm = this.modalService.create({
      nzTitle: 'Thêm hóa đơn',
      nzContent: AddOrderComponent,
      nzFooter: null
    });
    addForm.afterClose.asObservable().subscribe(
      result => {
        this.getOrderPaging();
      }
    )
  }

  deleteOrder(id: string) {
    this.orderService.deleteOrder(id).subscribe(
      res => {
        if (res.errors) {
          this.toastr.error(report.type.error, report.message.blank, 'Xoá thất bại!');
        } else {
          this.toastr.success(report.type.success, report.message.blank, 'Xoá thành công!');
          this.getOrderPaging();
        }
      }
    )
  }
}
