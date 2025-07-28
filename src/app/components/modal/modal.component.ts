import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { Product } from '../../../shared/interfaces/product.interface';
import { OrderService } from '../../../shared/services/order/order.service';
import {
  Order,
  OrderBodyData,
  OrderDetail,
} from '../../../shared/interfaces/order.interface';

import { ToasterService } from '../../toastr/toaster.service';
import { TableService } from '../../../shared/services/table/table.service';
import { Table } from '../../../shared/interfaces/table.interface';
import { FormsModule } from '@angular/forms';
import { CustomCurrencyPipe } from '../../../shared/pipes/customCurrency.pipe';
import { Tables } from '../../../shared/interface';
import { WebsocketService } from '../../../shared/services/websocket/websocket.service';
import { LanguageService } from '../../../shared/services/language/language.service';
import { report } from '../../../shared/message/report';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [FormsModule, CustomCurrencyPipe],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
})
export class ModalComponent implements OnInit, OnDestroy {
  constructor(
    @Inject(MAT_BOTTOM_SHEET_DATA) public product: Product,
    private toastrService: ToasterService,
    private tableService: TableService,
    private webSocketService: WebsocketService,
    private languageService: LanguageService,
    private bottomsheetRef: MatBottomSheetRef<ModalComponent>
  ) { }

  note: string = '';

  date: Date = new Date(Date.now() + 7 * 60 * 60 * 1000);

  currentDate: string = '';

  quantity: number = 1;

  tableId: string = '';

  orderId: string = '';

  orderDetailList: OrderDetail[] = [];

  orderDetail: OrderDetail = {
    id: '',
    orderId: '',
    product: {
      id: '',
      name_en: '',
      name_vn: '',
      price: 0,
      status: false,
      image: '',
      category: {
        id: '',
        name_en: '',
        name_vn: '',
        destination: undefined,
        index: 0,
      },
    },
    quantity: 0,
    status: 'PENDING',
    totalPrice: 0,
    note: '',
    discount: 0,
    destination: undefined,
    created_at: new Date(),
    remaining: 0
  };

  table?: Table;

  order: Order = {
    id: '',
    completedAt: this.date,
    createdAt: this.date,
    finalPrice: 0,
    orderDetail: [],
    paymentedAt: this.date,
    paymentMethod: 'TRANSFER',
    status: 'UNCHECKED',
    table: {
      id: '',
      name: '',
      categoryId: '',
      status: 'UNSET',
    },
    totalPrice: 0,
    discountPrice: 0,
    coupon: 0,
    customerId: '',
    user: {
      id: '',
      name: '',
      email: '',
      password: '',
      phone: '',
      role: 'STAFF',
    },
  };

  language = 'VN';

  ngOnInit(): void {
    this.language = this.languageService.language();

    const tableId = localStorage.getItem('tableId');

    if (tableId !== null) {
      this.tableService.getTableById(tableId).subscribe(
        (res) => {
          this.table = res.data;
        },
        (err) => {
          console.log(err);
        },
      );
    }
  }
  sendMessage() {
    this.webSocketService.sendMessage('orderDetail');
  }
  ngOnDestroy(): void { }

  handleQuantityChange(id: string): number {
    if (id == 'minus') {
      if (this.quantity <= 1) {
        return (this.quantity = 1);
      }
      return (this.quantity -= 1);
    } else if (id == 'plus') {
      return (this.quantity += 1);
    }

    return this.quantity;
  }

  handleClick(): void {
    if (this.isTableIdExisted()) {
      if (!this.isAlreadyExisted('orderDetail')) {
        localStorage.setItem('orderDetail', JSON.stringify([]));
      }
      this.createOrderDetail(this.product, this.quantity);
      this.sendMessage();
    } else {
      this.toastrService.info(report.type.info, report.message.qrScan);
    }
  }

  isTableIdExisted() {
    const tableIdLocal = localStorage.getItem('tableId');
    if (this.table?.status === 'UNSET' && tableIdLocal === null) {
      const tableUpdate: Tables = {
        ...this.table,
        status: 'SET',
      };
      this.tableService.updateTable(this.table.id, tableUpdate).subscribe(
        (res) => { },
        (err) => {
          console.log(err);
        },
      );
    }
    const tableId = localStorage.getItem('tableId');
    if (tableId) {
      return true;
    } else {
      return false;
    }
  }

  createOrderDetail(product: Product, quantity: number) {
    const listString = localStorage.getItem('orderDetail');
    const orderId = localStorage.getItem('orderId');
    if (listString === null || orderId === null) {
      return;
    }
    const list = JSON.parse(listString);
    this.orderDetailList = list;
    const orderDetailId = Date.now().toString();
    const orderDetail: OrderDetail = {
      id: orderDetailId,
      orderId: orderId,
      product: product,
      quantity: quantity,
      status: 'PENDING',
      totalPrice: quantity * product.price,
      note: this.note,
      destination: undefined,
      created_at: new Date(),
      remaining: quantity
    };

    this.orderDetailList.push(orderDetail);
    localStorage.setItem('orderDetail', JSON.stringify(this.orderDetailList));
    this.toastrService.success(report.type.success, report.message.addToList_success);
    this.bottomsheetRef.dismiss();
  }

  // createOrder(orderDetail: OrderDetail[]) {
  //   this.tableId = this.route.snapshot.queryParamMap.get('tableId') || "";
  // }

  // updateOrder(orderDetail: OrderDetail[]): Order {
  //   const orderUpdated: Order = {
  //     ...this.order,
  //     id: this.orderId,
  //     orderDetails: orderDetail,
  //   }
  //   localStorage.setItem("order", JSON.stringify(orderUpdated));

  //   return orderUpdated;
  // }

  isAlreadyExisted(item: string): boolean {
    if (!localStorage.getItem(item)) {
      return false;
    }
    return true;
  }
}
