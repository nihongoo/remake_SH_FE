import { Component, OnInit } from '@angular/core';
import { BillDetailComponent } from '../../../../components/staff-component/bill-detail/bill-detail.component';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../../../../../shared/services/order/order.service';
import {
  Order,
  OrderBodyData,
  OrderDetail,
  OrderDetail2,
} from '../../../../../shared/interfaces/order.interface';
import { ToasterService } from '../../../../toastr/toaster.service';
import { TableService } from '../../../../../shared/services/table/table.service';
import { Tables } from '../../../../../shared/interface';
import { FormsModule } from '@angular/forms';
import { WebsocketService } from '../../../../../shared/services/websocket/websocket.service';
import { report } from '../../../../../shared/message/report';

@Component({
  selector: 'app-bill',
  standalone: true,
  imports: [BillDetailComponent, FormsModule],
  templateUrl: './bill.component.html',
  styleUrl: './bill.component.scss',
})
export class BillComponent implements OnInit {
  newFinalPrice = 0;
  order: Order = {
    id: '',
    table: {
      id: '',
      name: '',
      categoryId: '',
      status: 'UNSET',
    },
    user: {
      id: '',
      email: '',
      name: '',
      password: '',
      phone: '',
      role: 'STAFF',
    },
    customerId: '',
    totalPrice: 0,
    finalPrice: 0,
    discountPrice: 0,
    coupon: 0,
    paymentMethod: 'CASH',
    createdAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    paymentedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    completedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
    status: 'CHECKED',
    orderDetails: [],
  };
  isOpen = false;
  customerPay = 0;
  payBackCustomer = 0;

  listOrderDetail: OrderDetail2[] = [];
  coupon = 0;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private router: Router,
    private toastrService: ToasterService,
    private tableService: TableService,
    private webSocketService: WebsocketService,
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.getOrderById(id);
      this.webSocketService.onMessage().subscribe((message) => {
        console.log("Recive message websocket!!!");
        this.getOrderById(id);
      });
    } else {
      console.log('id is null');
    }
  }

  getOrderById(id: string) {
    this.orderService.getOderByIdObservable(id).subscribe(
      (res) => {
        this.order = res.data;

        if (this.newFinalPrice === 0) {
          this.customerPay = this.order.finalPrice;
          this.payBackCustomer = this.customerPay - this.order.finalPrice;
        }
        this.getOrderDetail(this.order.id);
      },
      (err) => {
        console.log(err);
      },
    );
  }

  handleSubmit(orderId: string) {
    const orderBodyData: OrderBodyData = {
      id: orderId,
      tableId: this.order.table.id,
      userId: this.order.user.id,
      customerId: '0123456789',
      totalPrice: this.order.totalPrice,
      discountPrice: this.order.discountPrice,
      coupon: this.coupon,
      finalPrice: this.newFinalPrice,
      paymentMethod: this.order.paymentMethod,
      createdAt: this.order.createdAt,
      paymentedAt: this.order.paymentedAt,
      completedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
      status: 'CHECKED',
    };
    this.orderService.updateOrderById(orderId, orderBodyData).subscribe(
      (res) => {
        const tableUpdate: Tables = {
          ...this.order.table,
          status: 'UNSET',
        };
        this.tableService
          .updateTable(this.order.table.id, tableUpdate)
          .subscribe(
            (res) => {
              console.log('update table', res);
              this.toastrService.success(
                report.type.success,
                report.message.submit_success,
              );
              this.router.navigate(['/staff/order']);
            },
            (err) => {
              console.log(err);
            },
          );
      },
      (err) => {
        console.log(err);
      },
    );
  }
  handleClick(payment: string, orderId: string) {
    if (this.newFinalPrice === 0) {
      this.newFinalPrice = this.order.finalPrice;
    }
    console.log(this.newFinalPrice);

    const orderBodyData: OrderBodyData = {
      id: orderId,
      tableId: this.order.table.id,
      userId: this.order.user.id,
      totalPrice: this.order.totalPrice,
      discountPrice: this.order.discountPrice,
      coupon: this.coupon,
      finalPrice: this.order.finalPrice,
      customerId: '0123456789',
      paymentMethod: this.order.paymentMethod,
      createdAt: this.order.createdAt,
      paymentedAt: this.order.paymentedAt,
      completedAt: this.order.completedAt,
      status: this.order.status,
    };

    if (payment === 'cash') {
      orderBodyData.paymentMethod = 'CASH';
    } else if (payment === 'bank') {
      orderBodyData.paymentMethod = 'TRANSFER';
    } else if (payment === 'credit') {
      orderBodyData.paymentMethod = 'CREDIT';
    } else if (payment === 'debit') {
      orderBodyData.paymentMethod = 'DEBIT';
    }
    this.orderService
      .updateOrderById(orderBodyData.id, orderBodyData)
      .subscribe(
        (res) => {
          this.getOrderById(orderBodyData.id);
        },
        (err) => {
          console.log(err);
        },
      );
  }

  getOrderDetail(orderId: string) {
    this.orderService.getOrderDetail(orderId).subscribe(
      (res) => {
        if (res.errors) {
          return;
        }
        this.listOrderDetail = res.data.sort(
          (a, b) => parseInt(a.id) - parseInt(b.id),
        );
        let open = true;
        this.listOrderDetail.map((orderDetail) => {
          if (orderDetail.status !== 'DONE') {
            open = false;
            return;
          }
        });
        this.isOpen = open;
      }
    );
  }
  openModalSubmit() {
    this.isOpen = !this.isOpen;
  }

  handleIncreaseCustomerPay(number: number) {
    this.customerPay += number;
    this.payBackCustomer = this.customerPay - this.newFinalPrice;
  }
  calculatePayment() {
    this.payBackCustomer = this.customerPay - this.newFinalPrice;
  }
  minusFinalPrice(coupon: number) {
    this.coupon = coupon;
    this.newFinalPrice = this.order.finalPrice - (this.order.totalPrice * coupon) / 100;
    this.customerPay = this.newFinalPrice;
  }
  handleReloadOrder() {
    this.getOrderById(this.order.id);
  }
}
