import { Component } from '@angular/core';
import { CardComponent } from "../../components/card/card.component";

@Component({
  selector: 'app-ordered-items',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './ordered-items.component.html',
  styleUrl: './ordered-items.component.scss'
})
export class OrderedItemsComponent {
  handleClick():void {
    console.log("click:" )
  }
}
