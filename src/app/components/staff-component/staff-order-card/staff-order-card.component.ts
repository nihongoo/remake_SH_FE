import { Component, Input } from '@angular/core';
import { CustomCurrencyPipe } from '../../../../shared/pipes/customCurrency.pipe';

@Component({
  selector: 'app-staff-order-card',
  standalone: true,
  imports: [CustomCurrencyPipe],
  templateUrl: './staff-order-card.component.html',
  styleUrl: './staff-order-card.component.scss'
})
export class StaffOrderCardComponent {
  @Input() id = '';
  @Input() table = '';
  @Input() total = 0;

}
