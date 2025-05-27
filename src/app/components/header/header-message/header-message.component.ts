import { Component, EventEmitter, Input, Output } from '@angular/core';
import { OrderDetail } from '../../../../shared/interfaces/order.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-header-message',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './header-message.component.html',
  styleUrl: './header-message.component.scss'
})
export class HeaderMessageComponent {
  @Input() orderDetail?: any;
}
