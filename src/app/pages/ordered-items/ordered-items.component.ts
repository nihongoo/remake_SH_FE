import { Component, OnDestroy, OnInit } from '@angular/core';
import { CardComponent } from '../../components/ordered-items-component/card/card.component';
import {
  Order,
  OrderDetail,
  OrderDetail2,
} from '../../../shared/interfaces/order.interface';
import { OrderService } from '../../../shared/services/order/order.service';
import { TableService } from '../../../shared/services/table/table.service';
import { Table } from '../../../shared/interfaces/table.interface';
import { OrderSubmitComponent } from '../../components/ordered-items-component/order-submit/order-submit.component';
import { ToasterService } from '../../toastr/toaster.service';
import { WebsocketService } from '../../../shared/services/websocket/websocket.service';
import { LanguageService } from '../../../shared/services/language/language.service';
import { report } from '../../../shared/message/report';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ordered-items',
  standalone: true,
  imports: [
    CardComponent,
    OrderSubmitComponent,
    NzButtonModule,
    NzIconModule,
    RouterLink
  ],
  templateUrl: './ordered-items.component.html',
  styleUrl: './ordered-items.component.scss',
})
export class OrderedItemsComponent implements OnInit, OnDestroy {
  loading = false;
  filterType: string = 'non-ordered';
  orderId: string = '';
  orderDetailList: OrderDetail2[] = [];
  termOrderDetailList: OrderDetail2[] = [];
  total: number = 0;
  totalTerm: number = 0;
  table: Table = {
    id: '',
    categoryId: '',
    name: '',
    status: 'UNSET',
  };

  order: Order = {
    id: '',
    completedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    finalPrice: 0,
    orderDetails: [],
    paymentedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    paymentMethod: 'TRANSFER',
    discountPrice: 0,
    coupon: 0,
    status: 'UNCHECKED',
    table: {
      id: '',
      name: '',
      categoryId: '',
      status: 'UNSET',
    },
    customerId: '',
    totalPrice: 0,
    user: {
      id: '',
      name: '',
      email: '',
      password: '',
      phone: '',
      role: 'STAFF',
    }
  };

  language = '';

  constructor(
    private orderService: OrderService,
    private tableService: TableService,
    private toastrService: ToasterService,
    private webSocketService: WebsocketService,
    private languageService: LanguageService
  ) { }

  ngOnInit(): void {
    this.language = this.languageService.language();
    const orderId = localStorage.getItem('orderId');
    if (orderId === null) {
      return;
    }
    this.orderId = orderId;
    const tableIdString = localStorage.getItem('tableId') || '';
    this.tableService.getTableById(tableIdString).subscribe((res) => {
      this.table = res.data;
    });
    this.getOrderDetailListTerm();

    if (tableIdString !== "") {
      this.getOrderByTableId(tableIdString);
    }
  }
  ngOnDestroy(): void { }
  getOrderDetailListTerm() {
    const listOrderDetailTermString = localStorage.getItem('orderDetail');
    if (listOrderDetailTermString !== null) {
      const listOrderDetailTerm: OrderDetail[] = JSON.parse(listOrderDetailTermString);
      this.termOrderDetailList = listOrderDetailTerm.map(orderDetail => {
        let destination = orderDetail.product.category.destination;
        if (orderDetail.product.category.destination === null) {
          destination = orderDetail.product.category.category?.destination;
        }
        return {
          id: orderDetail.id,
          created_at: orderDetail.created_at,
          orderId: orderDetail.orderId,
          productId: orderDetail.product.id,
          productNameEn: orderDetail.product.name_en,
          productNameVn: orderDetail.product.name_vn,
          productPrice: orderDetail.product.price,
          quantity: orderDetail.quantity,
          remaining: orderDetail.quantity,
          status: orderDetail.status,
          totalPrice: orderDetail.totalPrice,
          destination: destination,
          discount: orderDetail.discount,
          note: orderDetail.note
        }
      })
      this.termOrderDetailList.map((orderDetail) => {
        this.totalTerm += orderDetail.totalPrice;
      });
    }
  }

  getOrderByTableId(tableId: string): Order {
    this.orderService.getOneOrderByTableId(tableId).subscribe(
      (res) => {
        this.order = res.data;


        if (res.data === null) {
          localStorage.removeItem('orderId');
          localStorage.removeItem('orderDetail');
          localStorage.removeItem('tableId');
        }
      },
      (err) => {
        console.log(err);
      },
    );
    return this.order;
  }

  handleClick(): void {
    if (this.termOrderDetailList.length < 1) {
      this.toastrService.info(report.type.info, report.message.remind_order);
      return;
    }
    this.loading = true;
    this.createOrderDetail(this.termOrderDetailList);
  }
  handleFilterClick(filterType: string) {
    const orderId = localStorage.getItem('orderId');
    if (orderId === null) {
      return;
    }
    let total = 0;
    this.filterType = filterType;
    if (filterType === 'non-ordered') {
      total = 0;
      this.termOrderDetailList.map((orderDetail) => {
        total += orderDetail.totalPrice;
      });
      this.total = total;
    } else {
      this.orderService.getOrderDetail(this.orderId).subscribe(
        (res) => {
          this.orderDetailList = res.data.sort(
            (a, b) => parseInt(a.id) - parseInt(b.id),
          );
        },
        (err) => {
          console.log(err);
        },
      );
      this.webSocketService.onMessage().subscribe((message) => {
        console.log("Recive message websocket!!!");
        this.orderService.getOrderDetail(this.orderId).subscribe(
          (res) => {
            this.orderDetailList = res.data.sort(
              (a, b) => parseInt(a.id) - parseInt(b.id),
            );
          },
          (err) => {
            console.log(err);
          },
        );
      });
      this.orderService.getTotalPrice(this.orderId).subscribe((res) => {
        this.total = res.data.totalPrice;
      });
    }
  }

  createOrderDetail(termOrderDetailList: OrderDetail2[]) {
    const orderDetailListBody: OrderDetail2[] = termOrderDetailList.map((orderDetail) => ({
      id: orderDetail.id,
      orderId: orderDetail.orderId,
      productId: orderDetail.productId,
      quantity: orderDetail.quantity,
      totalPrice: orderDetail.totalPrice,
      note: orderDetail.note,
      status: orderDetail.status,
      created_at: orderDetail.created_at,
      remaining: orderDetail.quantity,
      destination: orderDetail.destination,
      productNameEn: orderDetail.productNameEn,
      productNameVn: orderDetail.productNameVn,
      productPrice: orderDetail.productPrice,
      discount: orderDetail.discount,
    } as OrderDetail2));


    this.orderService.createOrderDetail(orderDetailListBody).subscribe(
      (res) => {
        this.termOrderDetailList = [];
        localStorage.removeItem('orderDetail');
        this.webSocketService.sendMessage('PENDING');
        this.loading = false;
        this.toastrService.success(report.type.success, report.message.order_success);
      },
      (err) => {
        console.log(err);
      },
    );
  }

  handleRefresh(orderDetailListNew: OrderDetail2[]) {
    this.orderDetailList = orderDetailListNew;
    this.total = 0;
    this.orderDetailList.map((orderDetail) => {
      this.total += orderDetail.totalPrice;
    });
    this.webSocketService.sendMessage('orderDetail');
  }
  handleRefresh2(orderDetailListNew: OrderDetail2[]) {
    this.termOrderDetailList = orderDetailListNew;
    this.totalTerm = 0;
    this.termOrderDetailList.map((orderDetail) => {
      this.totalTerm += orderDetail.totalPrice;
    });
    console.log(this.totalTerm);
  }
}
