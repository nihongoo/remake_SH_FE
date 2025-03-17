import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { MenuService } from '../../services/menu.service';
import { Group, Item, MenuData, } from '../../../shared/interface';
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
}
