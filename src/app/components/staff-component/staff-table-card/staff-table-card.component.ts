import { Component, Input,OnDestroy, OnInit } from '@angular/core';
import { OrderService } from '../../../../shared/services/order/order.service';
import { interval, startWith, Subscription, switchMap } from 'rxjs';

@Component({
  selector: 'app-staff-table-card',
  standalone: true,
  imports: [],
  templateUrl: './staff-table-card.component.html',
  styleUrl: './staff-table-card.component.scss'
})
export class StaffTableCardComponent implements OnInit, OnDestroy{
  private pollingSubscription!: Subscription;
  @Input() name = '';
  @Input() id = '';
  @Input() status: string = "";
  @Input() change = false;
  hasOrder = false;
  constructor(private orderService: OrderService){}
  
  ngOnInit(): void {
    this.orderService.getOrderByTableId(this.id).subscribe(
      (res) => {
        if (res.data !== null) {
          this.pollingSubscription = interval(5000)
            .pipe(startWith(0), switchMap(() => this.orderService.getOrderDetail(res.data[0].id))).subscribe(
              (response) => {
                let hasOrder = false;
                response.data.map(orderdetail => {
                  if (orderdetail.status === "PENDING") {
                    hasOrder = true
                  }
                  
                })
                this.hasOrder = hasOrder;
              }
            )
        }
      }, (err) => {
        console.log(err);

      }
    )
  }
  ngOnDestroy(): void {
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
    }
  }
}
