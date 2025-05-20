import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { CustomCurrencyPipe } from '../../../shared/pipes/customCurrency.pipe';
import { Product } from '../../../shared/interfaces/product.interface';
import { Category } from '../../../shared/interfaces/category.interface';
import { OrderService } from '../../../shared/services/order/order.service';
import { ToasterService } from '../../toastr/toaster.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CustomCurrencyPipe],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
})
export class MenuComponent {
  @Input() products: Product[] = [];

  @Input() categories: Category[] = [];

  @Input() category: Category = {
    id: '',
    name_en: '',
    name_vn: '',
    destination: undefined,
  };

  @Output() selectProductEvent = new EventEmitter<Product>();
  constructor(
    private orderService: OrderService,
    private toastr: ToasterService,
  ) {}

  onSelectProduct(product: Product) {
    this.selectProductEvent.emit(product);
  }
}
