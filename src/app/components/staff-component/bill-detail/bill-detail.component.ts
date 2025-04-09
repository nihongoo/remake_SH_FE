import { Component, Input } from '@angular/core';
import { Order } from '../../../../shared/interfaces/order.interface';

@Component({
  selector: 'app-bill-detail',
  standalone: true,
  imports: [],
  templateUrl: './bill-detail.component.html',
  styleUrl: './bill-detail.component.scss'
})
export class BillDetailComponent {
  @Input() listOrder: Order[] = [];

}
