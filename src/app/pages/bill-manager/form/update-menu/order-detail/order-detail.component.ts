import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { OrderDetail2 } from '../../../../../../shared/interfaces/order.interface';
import { CustomCurrencyPipe } from '../../../../../../shared/pipes/customCurrency.pipe';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../../../../shared/interfaces/product.interface';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { OrderService } from '../../../../../../shared/services/order/order.service';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [
    CustomCurrencyPipe,
    NzSelectModule,
    FormsModule,
    NzInputModule,
    NzButtonModule,
    NzPopconfirmModule
  ],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.scss'
})
export class OrderDetailComponent implements OnInit {

  constructor(
    private orderService: OrderService,
    private cdr: ChangeDetectorRef
  ) { }

  @Input() detail?: OrderDetail2;
  @Input() products: Product[] = [];

  @Output() deleteDetail = new EventEmitter();
  @Output() updateDetail = new EventEmitter();

  selectedValue: string = '';
  number = 0;

  ngOnInit(): void {
    this.selectedValue = this.detail?.productId || "";
    this.number = this.detail?.quantity || 0;
  }

  updateOrderDetail() {
    if (!this.detail) {
      return;
    }
    const product = this.products.find(product => product.id === this.selectedValue);
    if (!product) {
      return;
    }
    const body: OrderDetail2 = {
      id: this.detail.id,
      orderId: this.detail.orderId,
      created_at: this.detail.created_at,
      productId: product.id,
      productNameEn: product.name_en,
      productNameVn: product.name_vn,
      productPrice: product.price,
      quantity: this.number,
      remaining: 0,
      totalPrice: product.price * this.number,
      destination: product.category.destination || product.category.category?.destination,
      discount: this.detail.discount,
      note: this.detail.note,
      status: 'DONE'
    }

    this.orderService.updateOrderDetail(this.detail.id, body).subscribe(
      res => {
        if (res.errors) {
          console.log(res.errors);
          return;
        }
        this.detail = res.data;
        this.cdr.detectChanges();
        this.updateDetail.emit(res.data);
      },
      err => {
        console.log(err);
        
      }
    )
  }
  deleteOrderDetail(id:string) {
    this.orderService.deleteOrderDetail(id).subscribe(
      res => {
        this.deleteDetail.emit(id);
      }
    )
  }
  isValid() {
    if (this.number < 1) {
      return false;
    }
    if (this.number === this.detail?.quantity && this.selectedValue === this.detail.productId) {
      
      return false;
    }
    return true;
  }
}
