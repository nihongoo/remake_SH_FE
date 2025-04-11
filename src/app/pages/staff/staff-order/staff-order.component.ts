import { Component, OnInit } from '@angular/core';
import { StaffOrderCardComponent } from "../../../components/staff-component/staff-order-card/staff-order-card.component";
import { Router } from '@angular/router';
import { OrderService } from '../../../../shared/services/service/order.service';
import { Order } from '../../../../shared/interfaces/order.interface';

@Component({
  selector: 'app-staff-order',
  standalone: true,
  imports: [StaffOrderCardComponent],
  templateUrl: './staff-order.component.html',
  styleUrl: './staff-order.component.scss'
})
export class StaffOrderComponent implements OnInit {
  constructor(private orderService: OrderService) { }

  ngOnInit(): void {
    this.orderService.getOderObservable().subscribe(
      (res) => {
        this.listOrder = res.data;
        console.log(this.listOrder);

      }

    )
  }
  listOrder: Order[] = [];

}
