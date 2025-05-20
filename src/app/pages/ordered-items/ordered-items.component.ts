import { Component, OnDestroy, OnInit } from '@angular/core';
import { CardComponent } from '../../components/ordered-items-component/card/card.component';
import {
  Order,
  OrderBodyData,
  OrderDetail,
  OrderResponse,
} from '../../../shared/interfaces/order.interface';
import { OrderService } from '../../../shared/services/order/order.service';
import { TableService } from '../../../shared/services/table/table.service';
import { Table } from '../../../shared/interfaces/table.interface';
import { OrderSubmitComponent } from '../../components/ordered-items-component/order-submit/order-submit.component';
import { ToasterService } from '../../toastr/toaster.service';
import { WebsocketService } from '../../../shared/services/websocket/websocket.service';

@Component({
  selector: 'app-ordered-items',
  standalone: true,
  imports: [CardComponent, OrderSubmitComponent],
  templateUrl: './ordered-items.component.html',
  styleUrl: './ordered-items.component.scss',
})
export class OrderedItemsComponent implements OnInit, OnDestroy {
  filterType: string = 'non-ordered';
  orderId: string = '';
  orderDetailList: OrderDetail[] = [];
  termOrderDetailList: OrderDetail[] = [];
  total: number = 0;
  totalTerm: number = 0;
  table: Table = {
    id: '',
    categoryId: '',
    name: '',
    status: 'UNSET',
  };

  orderResponse: OrderResponse = {
    statusCode: 0,
    message: '',
    meta: '',
    data: {
      id: '',
      completedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
      createdAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
      finalPrice: 0,
      orderDetails: [],
      paymentedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
      paymentMethod: 'TRANSFER',
      discountPrice: 0,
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
      },
    },
  };

  constructor(
    private orderService: OrderService,
    private tableService: TableService,
    private toastrService: ToasterService,
    private webSocketService: WebsocketService,
  ) {}

  ngOnInit(): void {
    this.orderId = localStorage.getItem('orderId') || '';
    if (this.orderId === null) {
      console.log('required orderId');
      return;
    }

    const tableIdString = localStorage.getItem('tableId') || '';
    this.tableService.getTableById(tableIdString).subscribe((res) => {
      this.table = res.data;
    });
    this.getOrderDetailListTerm();

    this.getOrderById(this.orderId);
  }
  ngOnDestroy(): void {}
  getOrderDetailListTerm() {
    const listOrderDetailTermString = localStorage.getItem('orderDetail');
    if (listOrderDetailTermString !== null) {
      const listOrderDetailTerm = JSON.parse(listOrderDetailTermString);
      this.termOrderDetailList = listOrderDetailTerm;
      this.termOrderDetailList.map((orderDetail) => {
        this.totalTerm += orderDetail.totalPrice;
      });
    }
  }

  getOrderById(orderId: string): OrderResponse {
    this.orderService.getOderByIdObservable(orderId).subscribe(
      (res) => {
        this.orderResponse = res;
        if (res.data?.status === 'CHECKED') {
          localStorage.removeItem('orderId');
          localStorage.removeItem('orderDetail');
          localStorage.removeItem('tableId');
        }
      },
      (err) => {
        console.log(err);
      },
    );
    return this.orderResponse;
  }

  getAllOrderDetailByOrderId(orderId: string) {
    this.orderService.getOrderDetail(orderId).subscribe(
      (res) => {
        this.orderDetailList = res.data;

        this.updateOrder();
      },
      (err) => {
        console.log(err);
      },
    );
  }

  handleClick(): void {
    this.createOrderDetail(this.termOrderDetailList);
  }
  handleFilterClick(filterType: string) {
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

  createOrderDetail(termOrderDetailList: OrderDetail[]) {
    const orderDetailListBody = termOrderDetailList.map((orderDetail) => ({
      id: orderDetail.id,
      orderId: orderDetail.orderId,
      productId: orderDetail.product.id,
      quantity: orderDetail.quantity,
      totalPrice: orderDetail.totalPrice,
      note: orderDetail.note,
      status: orderDetail.status,
    }));
    this.orderService.createOrderDetail(orderDetailListBody).subscribe(
      (res) => {
        if (this.getOrderById(this.orderId).data.completedAt !== null) {
          this.getAllOrderDetailByOrderId(this.orderId);
        } else {
          localStorage.removeItem('orderDetail');
          this.createOrder();
        }
      },
      (err) => {
        console.log(err);
      },
    );
  }

  createOrder() {
    if (this.orderId === null) {
      console.log('create order required orderId');
      return;
    }
    let total = 0;
    let discount = 0;
    this.termOrderDetailList.map((termOrderDetail) => {
      if (termOrderDetail.discount) {
        discount += termOrderDetail.discount;
      }
      total += termOrderDetail.totalPrice;
    });
    const finalPrice = this.totalTerm - discount;
    const tableId = localStorage.getItem('tableId') || '';
    const orderBodyData: OrderBodyData = {
      id: this.orderId,
      tableId: tableId,
      userId: '67ef64b4cb41160882da5002',
      totalPrice: total,
      discountPrice: discount,
      finalPrice: finalPrice,
      customerId: '0123456789',
      paymentMethod: 'CASH',
      createdAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
      paymentedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
      completedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
      status: 'UNCHECKED',
    };
    this.orderService.updateOrderById(this.orderId, orderBodyData).subscribe(
      (res) => {
        this.termOrderDetailList = [];
        this.webSocketService.sendMessage('orderDetail');
        this.toastrService.success('Thông báo', 'Đặt thành công!');
      },
      (err) => {
        console.log(err);
      },
    );
  }

  updateOrder() {
    const order: Order = this.orderResponse.data;
    console.log(this.orderDetailList);
    let total = 0;
    let discount = 0;
    this.orderDetailList.map((orderDetail) => {
      if (orderDetail.discount) {
        discount += orderDetail.discount;
      }
      total += orderDetail.totalPrice;
    });
    const orderBodyData: OrderBodyData = {
      id: order.id,
      tableId: order.table.id,
      userId: order.user.id,
      customerId: '0123456789',
      totalPrice: total,
      discountPrice: discount,
      finalPrice: total - discount,
      paymentMethod: order.paymentMethod,
      createdAt: order.createdAt,
      paymentedAt: order.paymentedAt,
      completedAt: order.completedAt,
      status: order.status,
    };
    this.orderService
      .updateOrderById(orderBodyData.id, orderBodyData)
      .subscribe(
        (res) => {
          console.log(res);
          localStorage.removeItem('orderDetail');
          this.termOrderDetailList = [];
          this.webSocketService.sendMessage('orderDetail');
          this.toastrService.success('Thông báo', 'Đặt thành công!');
        },
        (err) => {
          console.log(err);
        },
      );
  }

  handleRefresh(orderDetailListNew: OrderDetail[]) {
    this.orderDetailList = orderDetailListNew;
    this.total = 0;
    this.orderDetailList.map((orderDetail) => {
      this.total += orderDetail.totalPrice;
    });
    this.webSocketService.sendMessage('orderDetail');
  }
  handleRefresh2(orderDetailListNew: OrderDetail[]) {
    this.termOrderDetailList = orderDetailListNew;
    this.totalTerm = 0;
    this.termOrderDetailList.map((orderDetail) => {
      this.totalTerm += orderDetail.totalPrice;
    });
    console.log(this.totalTerm);
  }
}
