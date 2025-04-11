import { Component, Input } from '@angular/core';
import { KitchenListFoodModelComponent } from "./kitchen-list-food-model/kitchen-list-food-model.component";

@Component({
  selector: 'app-kitchen-food-type',
  standalone: true,
  imports: [KitchenListFoodModelComponent],
  templateUrl: './kitchen-food-type.component.html',
  styleUrl: './kitchen-food-type.component.scss'
})
export class KitchenFoodTypeComponent {

  @Input() foodType: any;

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
