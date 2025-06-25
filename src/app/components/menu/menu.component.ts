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
import { report } from '../../../shared/message/report';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CustomCurrencyPipe],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
})
export class MenuComponent {
  @Input() language = 'VN';

  @Input() products: Product[] = [];

  @Input() categories: Category[] = [];

  @Input() category: Category = {
    id: '',
    name_en: '',
    name_vn: '',
    destination: undefined,
    index: 0,
  };

  @Output() selectProductEvent = new EventEmitter<Product>();
  constructor(
    private toastr: ToasterService,
    private orderService: OrderService
  ) { }

  onSelectProduct(product: Product) {
    const orderId = localStorage.getItem("orderId");
    const tableId = localStorage.getItem("tableId");
    if (orderId && tableId) {
      this.orderService.getOneOrderByTableId(tableId).subscribe(
        (res) => {
          if (res.errors) {
            this.toastr.info(report.type.info, report.message.qrScan)
            localStorage.removeItem('orderId');
            localStorage.removeItem('tableId');
          } else {
            this.selectProductEvent.emit(product);
          }
        }
      )
    } else {
      this.toastr.info(report.type.info, report.message.qrScan)
    }
  }
}
