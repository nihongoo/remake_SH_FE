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
  message: string = "";
  
  constructor(private orderService: OrderService){}

  ngOnChanges(changes: SimpleChanges): void {
    changes['id'];
    this.orderService.getOrderByTableId(this.id).subscribe(
      (res) => {
        this.message = res.message;
        console.log(this.message);
      }
    )
  }
  
}
