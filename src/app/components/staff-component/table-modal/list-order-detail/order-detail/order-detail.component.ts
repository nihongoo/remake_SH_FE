import { Component, EventEmitter, Input, Output } from '@angular/core';
import { OrderDetail } from '../../../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../../../shared/services/order/order.service';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.scss'
})
export class OrderDetailComponent {
  @Input() orderDetail?: OrderDetail;
  @Output() refresh = new EventEmitter<string>();
  popUpOpen = true;
  
  constructor(private orderService: OrderService){}
  removeOrderDetail() {
    if (!this.orderDetail) {
      return;
    }
    this.orderService.deleteOrderDetail(this.orderDetail?.id).subscribe(
      (res) => {
        this.closePopUp();
        this.refresh.emit(this.orderDetail?.id);
      }, (err) => {
        console.log(err);
      }
    );
  }
  popUp() {
    this.popUpOpen = false
  }
  closePopUp() {
    this.popUpOpen = true
  }
}
