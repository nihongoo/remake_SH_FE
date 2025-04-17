import { Component, EventEmitter, Input, Output, output } from '@angular/core';
import { KitchenListFoodModelComponent } from "./kitchen-list-food-model/kitchen-list-food-model.component";
import { OrderDetail, OrderDetailGroupBy } from '../../../../shared/interfaces/order.interface';

@Component({
  selector: 'app-kitchen-food-type',
  standalone: true,
  imports: [KitchenListFoodModelComponent],
  templateUrl: './kitchen-food-type.component.html',
  styleUrl: './kitchen-food-type.component.scss'
})
export class KitchenFoodTypeComponent {
  @Output() refreshToKitchen = new EventEmitter()
  refresh() {
    this.refreshToKitchen.emit();
  }

  @Input() orderDetailList: OrderDetailGroupBy = {
    name: "",
    data: [],
    quantity: 0
  };

  isModelOpen = false;
  open = '';

  openModel() {
    if (this.isModelOpen === false) {
      this.isModelOpen = true;
      this.open = 'open';
    } else {
      this.isModelOpen = false;
      this.open = '';
    }
  }

}
