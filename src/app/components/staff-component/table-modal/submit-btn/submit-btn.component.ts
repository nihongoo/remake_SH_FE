import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import {
  OrderDetail,
  OrderDetail2,
  OrderDetailBodyData,
} from '../../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../../shared/services/order/order.service';
import { ToasterService } from '../../../../toastr/toaster.service';
import { forkJoin, isEmpty } from 'rxjs';
import { WebsocketService } from '../../../../../shared/services/websocket/websocket.service';
import { report } from '../../../../../shared/message/report';

@Component({
  selector: 'app-submit-btn',
  standalone: true,
  imports: [],
  templateUrl: './submit-btn.component.html',
  styleUrl: './submit-btn.component.scss',
})
export class SubmitBtnComponent implements OnChanges {
  @Input() orderDetailList: OrderDetail2[] = [];
  @Input() orderDetailListNonFilter: OrderDetail2[] = [];
  @Output() refresh = new EventEmitter();
  @Input() loading = false;

  constructor(
    private orderService: OrderService,
    private toastrService: ToasterService,
    private webSocketService: WebsocketService
  ) { }
  ngOnChanges(changes: SimpleChanges): void {
  }
  handleSubmit() {
    if (this.orderDetailList.length === 0) {
      return;
    }

    this.loading = true;
    const updateOrderDetail = this.orderDetailList.map((f) => {
      const orderDetailBodyData: OrderDetail2 = {
        id: f.id,
        orderId: f.orderId,
        productId: f.productId,
        discount: f.discount,
        note: f.note,
        quantity: f.quantity,
        totalPrice: f.totalPrice,
        status: 'PROCESSING',
        created_at: f.created_at,
        remaining: f.remaining,
        productNameEn: f.productNameEn,
        productNameVn: f.productNameVn,
        productPrice: f.productPrice,
        destination: f.destination
      };
      return this.orderService.updateOrderDetail(f.id, orderDetailBodyData);
    });
    forkJoin(updateOrderDetail).subscribe({
      next: (responses) => {
        this.loading = false;
        this.toastrService.success(report.type.success, report.message.submit_success);
        this.refresh.emit();
      },
      error: (err) => {
        console.error('Lỗi khi cập nhật một trong các order detail:', err);
      }
    });

  }
  handleCancel() {
    if (this.orderDetailList.length === 0) {
      return;
    }
    this.loading = true;
    this.orderDetailList.map((f) => {
      this.orderService.deleteOrderDetail(f.id).subscribe(
        (res) => {
          this.refresh.emit();
          this.loading = false;
        },
        (err) => {
          console.log(err);
        },
      );
    });
  }
}
