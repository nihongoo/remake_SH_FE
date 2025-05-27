import {
  Component,
  Input,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { OrderService } from '../../../../shared/services/order/order.service';
import { WebsocketService } from '../../../../shared/services/websocket/websocket.service';

@Component({
  selector: 'app-staff-table-card',
  standalone: true,
  imports: [],
  templateUrl: './staff-table-card.component.html',
  styleUrl: './staff-table-card.component.scss',
})
export class StaffTableCardComponent implements OnInit, OnDestroy {
  @Input() name = '';
  @Input() id = '';
  @Input() status: string = '';
  @Input() change = false;
  hasOrder = false;
  constructor(
    private orderService: OrderService,
    private webSocketService: WebsocketService,
  ) {}

  ngOnInit(): void {
    
    this.webSocketService.onMessage().subscribe(message => {
      console.log("Recive message websocket");
      if (this.status === "SET") {
        this.orderService.getOrderByTableId(this.id).subscribe(
          (res) => {
            if (res.data !== null) {
              this.getAndCheckOrderDetail(res.data[0].id);
            }
          },
          (err) => {
            console.log(err);
          },
        );
      }
    });
    if (this.status === 'SET') {
      this.orderService.getOrderByTableId(this.id).subscribe(
        (res) => {
          if (res.data !== null) {
            this.getAndCheckOrderDetail(res.data[0].id);
          }
        },
        (err) => {
          console.log(err);
        },
      );
    }
  }
  getAndCheckOrderDetail(id:string) {
    this.orderService.getOrderDetail(id).subscribe(
      (res) => {
        let hasOrder = false
        this.hasOrder = hasOrder
        res.data.map(orderDetail => {
          if (orderDetail.status === "PENDING") {
            hasOrder = true;
          }
          this.hasOrder = hasOrder
        })
      }
    )
  }
  ngOnDestroy(): void {}
}
