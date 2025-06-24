import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  output,
  SimpleChanges,
} from '@angular/core';
import { KitchenListFoodModelComponent } from './kitchen-list-food-model/kitchen-list-food-model.component';
import {
  OrderDetail,
  OrderDetail2,
  OrderDetailGroupBy,
} from '../../../../shared/interfaces/order.interface';

@Component({
  selector: 'app-kitchen-food-type',
  standalone: true,
  imports: [KitchenListFoodModelComponent],
  templateUrl: './kitchen-food-type.component.html',
  styleUrl: './kitchen-food-type.component.scss',
})
export class KitchenFoodTypeComponent implements OnChanges {
  @Output() refreshToKitchen = new EventEmitter();
  totalQuantity = 0;
  

  @Input() orderDetailList: OrderDetailGroupBy = {
    name: '',
    data: [],
    quantity: 0,
    time: '',
  };
  orderDetailListSort: OrderDetail2[] = [];
  ngOnChanges(changes: SimpleChanges): void {
    this.orderDetailListSort = this.orderDetailList.data;
    if (localStorage.getItem(this.orderDetailList.name) === null) {
      let count = 0;
      this.orderDetailListSort.map((orderDetail) => {
        count += orderDetail.remaining;
        this.totalQuantity = count;
      });
    } else {
      this.totalQuantity = parseInt(
        localStorage.getItem(this.orderDetailList.name) || '0',
      );
    }
  }
  ngOnInit(): void {
    console.log(this.orderDetailList);
    
  }

  isModelOpen = false;
  open = '';

  openModel() {
    if (this.isModelOpen === false) {
      this.isModelOpen = true;
      this.open = 'open';
    } else {
      this.isModelOpen = false;
      this.open = '';
    }
  }

  decreaseQuantity() {
    if (this.totalQuantity <= 1) {
      localStorage.removeItem(this.orderDetailList.name);
    } else {
      this.totalQuantity = this.totalQuantity - 1;
    }
  }
  refresh(orderDetail: OrderDetail) {
    this.refreshToKitchen.emit(orderDetail);
    const newListOrderDetail = this.orderDetailList.data.filter(
      (f) => f.id !== orderDetail.id,
    );
    this.orderDetailListSort = newListOrderDetail.sort();
  }
}
