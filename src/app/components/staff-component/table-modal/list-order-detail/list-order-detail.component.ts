import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { OrderDetailComponent } from './order-detail/order-detail.component';
import { OrderDetail, OrderDetail2 } from '../../../../../shared/interfaces/order.interface';

@Component({
  selector: 'app-list-order-detail',
  standalone: true,
  imports: [OrderDetailComponent],
  templateUrl: './list-order-detail.component.html',
  styleUrl: './list-order-detail.component.scss',
})
export class ListOrderDetailComponent implements OnChanges {
  @Input() orderDetailList: OrderDetail2[] = [];
  @Input() orderDetailListNonFilter: OrderDetail2[] = [];
  @Output() refreshModal = new EventEmitter();
  ngOnChanges(changes: SimpleChanges): void {}
  handleRemoveOrderDetail() {
    this.refreshModal.emit();
  }
}
