import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzTableModule, NzTableQueryParams } from 'ng-zorro-antd/table';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { CustomCurrencyPipe } from '../../../../shared/pipes/customCurrency.pipe';
import { NzDrawerModule, NzDrawerService } from 'ng-zorro-antd/drawer';
import { DataDetailComponent } from '../data-detail/data-detail.component';

@Component({
  selector: 'app-data',
  standalone: true,
  imports: [
    NzTableModule,
    NzToolTipModule,
    NzIconModule,
    NzPopconfirmModule,
    DatePipe,
    CustomCurrencyPipe,
    NzDrawerModule
  ],
  templateUrl: './data.component.html',
  styleUrl: './data.component.scss'
})
export class DataComponent {
  constructor(
    private NzDrawerService: NzDrawerService
  ) { }
  @Input() listData: any[] = [];
  @Input() done = false;
  @Input() listHeader: any[] = [];
  @Input() loading = false;
  @Input() actionBtn: string[] = [];


  @Output() refreshData = new EventEmitter();
  @Output() sortData = new EventEmitter();
  @Output() listChecked = new EventEmitter();

  //call open update form function from parent
  @Output() dataEditForm = new EventEmitter();

  //call delete function from parent
  @Output() delete = new EventEmitter<string>();

  //call open data detail from parent 
  @Output() detail = new EventEmitter();

  expandId: string[] = [];
  checked: boolean = false;
  setOfCheckedId = new Set<string>();

  getData(key: string, data: any) {

    if (!key) {
      return '';
    }
    const keys = key.split('.');
    let result = data;
    keys.forEach(item => {
      result = result[item];
    });

    return result;
  }

  deleteData(id: string) {
    this.delete.emit(id);
  }
  openEditForm(data: any) {
    this.dataEditForm.emit(data);
  }
  openDataDetail(data: any) {
    const titles = [
      {
        key: 'id',
        name: 'Mã hóa đơn',
        type: '',
      },
      {
        key: 'table.name',
        name: 'Bàn',
        type: '',
      },
      {
        key: 'orderDetail',
        name: 'Chi tiết món',
        type: '',
        child: [
          {
            key: 'productNameVn',
            name: 'Tên món',
            type: '',
          },
          {
            key: 'quantity',
            name: 'Số lượng',
            type: '',
          },
          {
            key: 'productPrice',
            name: 'Giá',
            type: 'currency',
          }
        ]
      },
      {
        key: 'serviceFee',
        name: 'Phí dịch vụ',
        type: '',
        child: [
          {
            key: 'name',
            name: 'Phí',
            type: '',
          },
          {
            key: 'price',
            name: 'Giá',
            type: 'currency',
          }
        ]
      },
      {
        key: 'paymentMethod',
        name: 'Phương thức thanh toán',
        type: '',
      },
      {
        key: 'createdAt',
        name: 'Ngày tạo',
        type: 'date',
      },
      {
        key: 'coupon',
        name: 'Khuyến mãi',
        type: '',
      },
      {
        key: 'status',
        name: 'Trạng thái',
        type: '',
      },
      {
        key: 'totalPrice',
        name: 'Tổng thanh toán',
        type: 'currency',
      },
      {
        key: 'finalPrice',
        name: 'Khách trả',
        type: 'currency',
      },
      {
        key: 'note',
        name: 'Khách nợ',
        type: '',
      }
    ]
    const dataDetail = {
      titles: titles,
      data: data,
      name: 'Hoá đơn',
      key: 'invoice',
      keyUpdate: 'updateOrder',
      keyDetail: 'detailOrder'
    }
    
    const drawer = this.NzDrawerService.create({
      nzTitle: 'Chi tiết hóa đơn',
      nzContent: DataDetailComponent,
      nzWidth: '55%',
      nzData: dataDetail
    })
  }
  onItemChecked(arg0: any, $event: boolean) {

  }
  onAllChecked($event: boolean) {

  }
  onQueryParamsChange(params: NzTableQueryParams) {
    // this.listData = [];
    let sortBy = '';
    let sortDirection = '';
    params.sort.forEach(sort => {
      if (sort.value !== null) {
        sortBy = sort.key;
        if (sort.value === 'ascend') {
          sortDirection = 'ASC';
        } else {
          sortDirection = 'DESC';
        }
      }
    })
    const data = {
      sortBy: sortBy,
      sortDirection: sortDirection
    }

    this.sortData.emit(data);
  }

}
