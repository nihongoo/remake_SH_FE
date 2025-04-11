import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-staff-table-card',
  standalone: true,
  imports: [],
  templateUrl: './staff-table-card.component.html',
  styleUrl: './staff-table-card.component.scss'
})
export class StaffTableCardComponent {
  @Input() name = '';
}
