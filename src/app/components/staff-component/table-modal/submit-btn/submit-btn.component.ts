import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  OrderDetail,
  OrderDetailBodyData,
} from '../../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../../shared/services/order/order.service';
import { ToasterService } from '../../../../toastr/toaster.service';
import { isEmpty } from 'rxjs';
import { WebsocketService } from '../../../../../shared/services/websocket/websocket.service';

@Component({
  selector: 'app-submit-btn',
  standalone: true,
  imports: [],
  templateUrl: './submit-btn.component.html',
  styleUrl: './submit-btn.component.scss',
})
export class SubmitBtnComponent {
  @Input() orderDetailList: OrderDetail[] = [];
  @Input() orderDetailListNonFilter: OrderDetail[] = [];
  @Output() refresh = new EventEmitter<OrderDetail[]>();

  constructor(
    private orderService: OrderService,
    private toastrService: ToasterService,
    private webSocketService: WebsocketService,
  ) {}

  handleSubmit() {
    if (this.orderDetailList.length === 0) {
      return;
    }
    this.orderDetailList.map((f) => {
      const orderDetailBodyData: OrderDetailBodyData = {
        id: f.id,
        orderId: f.orderId,
        productId: f.product.id,
        discount: f.discount,
        note: f.note,
        quantity: f.quantity,
        totalPrice: f.totalPrice,
        status: 'PROCESSING',
      };
      this.orderService.updateOrderDetail(f.id, orderDetailBodyData).subscribe(
        (res) => {},
        (err) => {
          console.log(err);
        },
      );
    });
    this.orderDetailList.map((orderDetail) => {
      this.orderDetailListNonFilter.map((orderDetailNF) => {
        if (orderDetailNF.id === orderDetail.id) {
          orderDetailNF.status = 'PROCESSING';
        }
      });
    });
    this.toastrService.success('Thông báo', 'Xác nhận thành công!');
    this.refresh.emit(this.orderDetailListNonFilter);
  }
  handleCancel() {
    if (this.orderDetailList.length === 0) {
      return;
    }
    this.orderDetailList.map((f) => {
      this.orderService.deleteOrderDetail(f.id).subscribe(
        (res) => {
          this.refresh.emit([]);
        },
        (err) => {
          console.log(err);
        },
      );
    });
  }
}
