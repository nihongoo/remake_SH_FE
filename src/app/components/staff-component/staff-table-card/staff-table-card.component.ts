import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { OrderService } from '../../../../shared/services/order/order.service';

@Component({
  selector: 'app-staff-table-card',
  standalone: true,
  imports: [],
  templateUrl: './staff-table-card.component.html',
  styleUrl: './staff-table-card.component.scss'
})
export class StaffTableCardComponent implements OnChanges{
  @Input() name = '';
  @Input() id = '';
  @Input() status: string = "";
  @Input() change = false;
  hasOrder = false;
  constructor(private orderService: OrderService){}

  ngOnChanges(changes: SimpleChanges): void {
    console.log("changing");
    
    this.orderService.getOrderByTableId(this.id).subscribe(
      (res) => {
        if (res.data !== null) {
          this.orderService.getOrderDetail(res.data[0].id).subscribe(
            (res) => {
              res.data.map(orderdetail => {
                if (orderdetail.status === "PENDING") {
                  this.hasOrder = true;
                } else {
                  this.hasOrder = false;
                }
              })
            }, (err) => {
              console.log(err);
              
            }
          )
        }
      }, (err) => {
        console.log(err);
        
      }
    )
  }
  
}
