import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-staff-order-card',
  standalone: true,
  imports: [],
  templateUrl: './staff-order-card.component.html',
  styleUrl: './staff-order-card.component.scss'
})
export class StaffOrderCardComponent {
  @Input() id = '';
  @Input() table = '';
  @Input() total = 0;

}
