import { Component, OnDestroy, OnInit } from '@angular/core';
import { StaffOrderCardComponent } from "../../../components/staff-component/staff-order-card/staff-order-card.component";
import { OrderService } from '../../../../shared/services/order/order.service';
import { Order } from '../../../../shared/interfaces/order.interface';
import { interval, startWith, Subscription, switchMap } from 'rxjs';
import { WebsocketService } from '../../../../shared/services/websocket/websocket.service';

@Component({
  selector: 'app-staff-order',
  standalone: true,
  imports: [StaffOrderCardComponent],
  templateUrl: './staff-order.component.html',
  styleUrl: './staff-order.component.scss'
})
export class StaffOrderComponent implements OnInit, OnDestroy {

  constructor(private orderService: OrderService,
    private webSocketService: WebsocketService
  ) { }


  listOrder: Order[] = [];
  ngOnInit(): void {
    this.getOrders();
    this.webSocketService.connect("");
    this.webSocketService.onMessage().subscribe(message => {
      this.getOrders();
    })
  }

  getOrders() {
    this.orderService.getOderObservable().subscribe(
      (res) => {
        this.listOrder = res.data.sort((a, b) => {
          const aTime = new Date(a.createdAt).getTime();
          const bTime = new Date(b.createdAt).getTime();
          return aTime - bTime;
        });
      }
    )
  }
  ngOnDestroy(): void {
    this.webSocketService.disconnect();
  }
}
