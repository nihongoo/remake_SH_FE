import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Group, Item } from '../../../shared/interface';
import { CustomCurrencyPipe } from "../../../shared/pipes/customCurrency.pipe";

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CustomCurrencyPipe],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent {
  @Input() groups: Group[] = [];
  @Input() items: Item[] =[];

  @Output() selectItemEvent = new EventEmitter<Item>();

  onSelectItem(item: Item) {
    this.selectItemEvent.emit(item);
  }
}
