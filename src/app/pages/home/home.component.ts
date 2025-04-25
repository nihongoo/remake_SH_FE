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
import { TableService } from '../../../shared/services/table/table.service';
import { ToasterService } from '../../toastr/toaster.service';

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
    private router: Router,
    private tableService: TableService,
    private toastrService: ToasterService
  ) { }

  data: MenuData = {
    background: []
  };

  tableId: string = "";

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
    const tableId:string = this.route.snapshot.queryParamMap.get('tableId')||""
    const tableIdLocal = localStorage.getItem('tableId');
    if (!tableIdLocal) {
      this.getTableUnset(tableId);
    }
    this.router.navigate([''], { queryParams: { tableId: tableIdLocal } });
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
  getTableUnset(tableId: string) {
    this.tableService.getTableById(tableId).subscribe(
      (res) => {
        if (res.data.status === "SET") {
          this.toastrService.warning('Thông báo','Bàn đã được đặt! Mời quý khách chọn bàn khác!')
        }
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
