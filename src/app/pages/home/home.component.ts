import { Component, OnInit } from '@angular/core';
import { MenuComponent } from "../../components/menu/menu.component";
import { MenuService } from '../../services/menu.service';
import {MenuData, Group, Item, Background} from '../../../shared/interface';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MenuComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  constructor(
    private readonly menuService: MenuService
  ) {}

  data: MenuData = {
    group: [],
    background: []
  };

  groups: Group[] = [];

  backgrounds: Background[] = [];

  items: Item[] = [];

  ngOnInit(): void {
    this.menuService.getDataObservable().subscribe(
      (res) => {
        this.data = res;
        this.groups = this.data.group;
        this.backgrounds = this.data.background;

        console.log("data received: ", this.data);
        console.log(this.groups);
        console.log(this.backgrounds);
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
