import {Component, EventEmitter, Input, OnChanges, Output, SimpleChanges} from '@angular/core';
import { Item } from '../../../shared/interface';
import { CustomCurrencyPipe } from "../../../shared/pipes/customCurrency.pipe";
import {Product} from "../../../shared/interfaces/product.interface";
import {Category} from "../../../shared/interfaces/category.interface";

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CustomCurrencyPipe],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent implements OnChanges{

  @Input() products: Product[] = [];

  @Input() categories: Category[] = [];

  @Input() category: Category = {
    id: "",
    name_en: "",
    name_vn: ""
  };

  @Output() selectProductEvent = new EventEmitter<Product>();

  ngOnChanges(changes: SimpleChanges): void {

  }

  onSelectProduct(product: Product) {
    this.selectProductEvent.emit(product);
  }


}
