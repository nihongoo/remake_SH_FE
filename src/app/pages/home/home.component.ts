import { Component } from '@angular/core';
import { MenuComponent } from "../../components/menu/menu.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  setMenu = [
    { name: "menu.png" },
    { name: "cheese.png" },
    { name: "coldcut.png" },
    { name: "setColdcut.png" },
    { name: "canape&steak.png" },
    { name: "sideDishes.png" },
    { name: "drink.png" },
    { name: "cocktail.png" },
    { name: "mocktail.png" },
    { name: "alcohol.png" },
  ];

}
