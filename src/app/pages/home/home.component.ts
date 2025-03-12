import { Component } from '@angular/core';
import { MenuComponent } from "../../components/menu/menu.component";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  setMenu = [
    { name: "MenuSafeHouse-0001.jpg" },
    { name: "MenuSafeHouse-0002.jpg" },
    { name: "MenuSafeHouse-0003.jpg" },
    { name: "MenuSafeHouse-0004.jpg" },
    { name: "MenuSafeHouse-0005.jpg" },
    { name: "MenuSafeHouse-0006.jpg" },
    { name: "MenuSafeHouse-0007.jpg" },
    { name: "MenuSafeHouse-0008.jpg" },
    { name: "MenuSafeHouse-0009.jpg" },
    { name: "MenuSafeHouse-0010.jpg" },
  ];

}
