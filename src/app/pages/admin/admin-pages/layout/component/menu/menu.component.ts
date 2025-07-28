import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent {
  @Input() color = '#050505ff';
  @Input() backgroundUrl = 'url("/menu-image/salad-garden.jpg")';
  @Input() border = false;
  @Input() borderColor = '#132052';
  @Input() borderColorItem = '#000000';
}
