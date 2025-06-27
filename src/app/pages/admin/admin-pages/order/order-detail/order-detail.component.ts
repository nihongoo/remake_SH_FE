import { Component, EventEmitter, Inject, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Order, OrderDetail2 } from '../../../../../../shared/interfaces/order.interface';
import { DatePipe } from '@angular/common';
import { CustomCurrencyPipe } from '../../../../../../shared/pipes/customCurrency.pipe';
import { OrderService } from '../../../../../../shared/services/order/order.service';
import { FormUpdateComponent } from './form-update/form-update.component';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { report } from '../../../../../../shared/message/report';
import { Subject, takeUntil } from 'rxjs';
import { NzDrawerModule, NzDrawerRef } from 'ng-zorro-antd/drawer';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { OrderInvoiceComponent } from '../order-invoice/order-invoice.component';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [
    MatDialogModule,
    DatePipe,
    CustomCurrencyPipe,
    NzDrawerModule,
    NzListModule,
    NzBadgeModule,
    NzButtonModule,
    NzDescriptionsModule,
    NzPopconfirmModule,
    NzModalModule
  ],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.scss'
})
export class OrderDetailComponent implements OnInit, OnDestroy {

  @Input() order!: Order;

  constructor(
    private orderService: OrderService,
    private drawRef: NzDrawerRef,
    private toastr: ToasterService,
    private modal: NzModalService
  ) { }
  private destroy$ = new Subject<void>();
  @Output() dataChange = new EventEmitter();

  orderDetail: OrderDetail2[] = [];
  ngOnInit(): void {
    this.orderService.getOrderDetail(this.order.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe(
        (res) => {
          if (res.errors) {
            this.orderDetail = []
          } else {
            this.orderDetail = res.data
          }
        }
      )
  }
  deleteOrder(id: string) {
    this.orderService.deleteOrder(id).subscribe(
      (res) => {
        if (res.statusCode === 'SUCCESS') {
          this.toastr.success(report.type.success, report.message.success);
          this.drawRef.close();
        } else {
          this.toastr.error(report.type.error, report.message.error);
        }
      }
    )
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  openInvoice() {
    const order = this.order;
    order.orderDetails = this.orderDetail;
    
    this.modal.create({
      nzTitle: 'Hoá đơn',
      nzContent: OrderInvoiceComponent,
      nzData: order,
      nzFooter: null,
    })
  }
}
