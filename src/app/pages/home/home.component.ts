import { Component, OnInit } from '@angular/core';
import { MenuComponent } from "../../components/menu/menu.component";
import { MenuService } from '../../../shared/services/menu.service';
import { MenuData, Group, Item, Background } from '../../../shared/interface';
import { ModalComponent } from "../../components/modal/modal.component";
import { MatButtonModule } from '@angular/material/button';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { Product, ProductList } from "../../../shared/interfaces/product.interface";
import { Category, CategoryList } from "../../../shared/interfaces/category.interface";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MenuComponent,
    MatButtonModule,
    NgIf
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  constructor(
    private readonly menuService: MenuService,
    private readonly bottomSheet: MatBottomSheet
  ) { }

  data: MenuData = {
    group: [],
    background: []
  };

  categoriesData: CategoryList = {
    categories: []
  }

  categories: Category[] = [];

  category: Category = {
    id: "",
    name_en: "",
    name_vn: ""
  };

  backgrounds: Background[] = [];

  productsList: ProductList = {
    products: []
  };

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

  // onSelectItem(item: Item) {
  //   this.item = item;
  //   this.bottomSheet.open(ModalComponent, {data: this.item});
  // }

  selectProductEvent(product: Product) {
    this.product = product;
    this.bottomSheet.open(ModalComponent, {data: this.product});
  }


  ngOnInit(): void {
    this.menuService.getDataObservable().subscribe(
      (res) => {
        this.data = res;
        this.backgrounds = this.data.background;
      },
      (err) => {
        console.error('Error fetching data', err);
      }
    );

    // this.menuService.getItemsObservable().subscribe(
    //   (res) => {
    //     this.items = res;
    //   }
    // );

    this.menuService.getCategoryObservable().subscribe(
      (res) => {
        this.categoriesData = res;
        this.categories = this.categoriesData.categories;

      },
      (error) => {
        console.error('Error fetching categories data: ', error)
      }
    );

    this.menuService.getProductObservable().subscribe(
      (res) => {
        this.productsList = res;
        this.products = this.productsList.products;
      },
      (error) => {
        console.error('Error fetching products data: ', error)
      }
    );

  }
}
