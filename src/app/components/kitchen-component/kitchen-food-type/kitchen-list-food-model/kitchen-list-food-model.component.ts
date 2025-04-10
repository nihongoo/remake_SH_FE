import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-kitchen-list-food-model',
  standalone: true,
  imports: [],
  templateUrl: './kitchen-list-food-model.component.html',
  styleUrl: './kitchen-list-food-model.component.scss'
})
export class KitchenListFoodModelComponent {
  @Input() table: any;
  open = "";
  openArrow = ""
  handleSubmit(id: string) {
    console.log("submit",id);
    
  }
  handleClick() {
    if (this.open === "") {
      this.openArrow = "open-arrow";
      this.open = "open";
    } else {
      this.open = "";
      this.openArrow = "";
    }
  }

}
