import { Component, OnInit } from '@angular/core';
import { MenuComponent } from "../../components/menu/menu.component";
import { MenuService } from '../../services/menu.service';
import {MenuData, Group, Item, Background} from '../../../shared/interface';
import { ModalComponent } from "../../components/modal/modal.component";
import {MatButtonModule} from '@angular/material/button';
import { MatBottomSheet } from '@angular/material/bottom-sheet';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MenuComponent,
    ModalComponent,
    MatButtonModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  constructor(
    private readonly menuService: MenuService,
    private readonly bottomSheet: MatBottomSheet
  ) {}

  data: MenuData = {
    group: [],
    background: []
  };

  groups: Group[] = [];

  backgrounds: Background[] = [];

  items: Item[] = [];

  item: Item = {
    description_en: '',
    description_vi: '',
    price: 0,
    unit: '',
    quantity: undefined,
    weight: '',
    name_en: '',
    name_vi: ''
  }

  isShow = false;

  onSelectItem(item: Item) {
    this.item = item;
    this.bottomSheet.open(ModalComponent, {data: this.item});
  }


  ngOnInit(): void {
    this.menuService.getDataObservable().subscribe(
      (res) => {
        this.data = res;
        this.groups = this.data.group;
        this.backgrounds = this.data.background;
      },
      (err) => {
        console.error('Error fetching data', err);
      }
    );
    this.menuService.getItemsObservable().subscribe(
      (res) => {
        this.items = res;
      }
    );
  }
}
