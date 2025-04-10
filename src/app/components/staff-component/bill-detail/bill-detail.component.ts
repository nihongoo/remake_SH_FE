import { Component, Input } from '@angular/core';
import { Order } from '../../../../shared/interfaces/order.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-bill-detail',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './bill-detail.component.html',
  styleUrl: './bill-detail.component.scss'
})
export class BillDetailComponent {
  @Input() order: any;
}
