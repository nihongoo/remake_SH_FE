import { Component, OnDestroy, OnInit } from '@angular/core';
import { StaffOrderCardComponent } from "../../../components/staff-component/staff-order-card/staff-order-card.component";
import { OrderService } from '../../../../shared/services/order/order.service';
import { Order } from '../../../../shared/interfaces/order.interface';
import { interval, startWith, Subscription, switchMap } from 'rxjs';

@Component({
  selector: 'app-staff-order',
  standalone: true,
  imports: [StaffOrderCardComponent],
  templateUrl: './staff-order.component.html',
  styleUrl: './staff-order.component.scss'
})
export class StaffOrderComponent implements OnInit, OnDestroy {
  private pollingSubscription!: Subscription;

  constructor(private orderService: OrderService) { }


  listOrder: Order[] = [];
  ngOnInit(): void {
    this.pollingSubscription = interval(10000).pipe(startWith(0), switchMap(() => this.orderService.getOderObservable())).subscribe(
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
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
    }
  }
}
