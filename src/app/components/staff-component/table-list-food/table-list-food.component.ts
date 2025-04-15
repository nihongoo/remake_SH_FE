import { Component, Input } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';

@Component({
  selector: 'app-table-list-food',
  standalone: true,
  imports: [MatBadgeModule],
  templateUrl: './table-list-food.component.html',
  styleUrl: './table-list-food.component.scss'
})
export class TableListFoodComponent {
  @Input() name = '';
  @Input() quantity = 0;
  @Input() id = '';
}
