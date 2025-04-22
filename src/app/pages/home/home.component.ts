import {Component, OnInit} from '@angular/core';
import {MenuComponent} from "../../components/menu/menu.component";
import {MenuService} from '../../../shared/services/menu.service';
import {MenuData, Background} from '../../../shared/interface';
import {ModalComponent} from "../../components/modal/modal.component";
import {MatButtonModule} from '@angular/material/button';
import {MatBottomSheet} from '@angular/material/bottom-sheet';
import {Product} from "../../../shared/interfaces/product.interface";
import {Category, GroupCategory} from "../../../shared/interfaces/category.interface";
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MenuComponent,
    MatButtonModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  constructor (
    private readonly menuService: MenuService,
    private readonly bottomSheet: MatBottomSheet,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  data: MenuData = {
    background: []
  };

  categories: Category[] = [];

  parentCategories: Category[] = [];

  childCategories: Category[] = [];

  groupCategories: GroupCategory[] = [];

  category: Category = {
    id: "",
    name_en: "",
    name_vn: ""
  };

  backgrounds: Background[] = [];

  products: Product[] = [];

  product: Product = {
    category: {
      id: '',
      name_en: '',
      name_vn: ''
    },
    id: "",
    name_en: "",
    name_vn: "",
    price: 0,
    status: false
  };

  selectProductEvent(product: Product) {
    this.product = product;
    this.bottomSheet.open(ModalComponent, {data: this.product});
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const tableId = params['tableId'];
    });
    this.router.navigate([''], { queryParams: { tableId: 'vip1' } });
    this.menuService.getDataObservable().subscribe(
      (res) => {
        this.data = res;
        this.backgrounds = this.data.background;
      },
      (err) => {
        console.error('Error fetching data', err);
      }
    );

    this.menuService.getAllCategories().subscribe(
      (res) => {
        this.categories = res.data;
        for (const category of this.categories) {
          if (!category.category) {
            this.parentCategories.push(category);
            this.category = category
          }
          else if (category.category) {
            this.category = category
            this.childCategories.push(category);
          }
        }
        this.handleGroupCategories();
      }
    )

    this.menuService.getAllProducts().subscribe(
      (res) => {
        this.products = res.data;
      }
    )

    
  }

  handleGroupCategories () {
    this.groupCategories = this.parentCategories.map(
      (parent) => {
        return {
          ...parent,
          children: this.childCategories.filter(
            (child) => child.category && child.category.id === parent.id
          )
        }
    });
  }
}
