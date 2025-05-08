import { Component, Input } from '@angular/core';
import { OrderDetail } from '../../../../../shared/interfaces/order.interface';
import { CustomCurrencyPipe } from "../../../../../shared/pipes/customCurrency.pipe";

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CustomCurrencyPipe],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.scss'
})
export class OrderDetailComponent {
  @Input() orderDetail?: OrderDetail;
}
