import { Component, EventEmitter, Input, Output } from '@angular/core';
import { OrderDetailComponent } from "./order-detail/order-detail.component";
import { OrderDetail } from '../../../../../shared/interfaces/order.interface';

@Component({
  selector: 'app-list-order-detail',
  standalone: true,
  imports: [OrderDetailComponent],
  templateUrl: './list-order-detail.component.html',
  styleUrl: './list-order-detail.component.scss'
})
export class ListOrderDetailComponent {
  @Input() orderDetailList: OrderDetail[] = [];
  @Input() orderDetailListNonFilter: OrderDetail[] = [];
  @Output() refreshModal = new EventEmitter<OrderDetail[]>();
  handleRemoveOrderDetail(orderDetailId: string) {
    const newOrderDetail = this.orderDetailListNonFilter.filter(f => f.id !== orderDetailId)
    this.refreshModal.emit(newOrderDetail);
  }
}
