import { Component, EventEmitter, Input, OnInit, Output, output } from '@angular/core';
import { KitchenListFoodModelComponent } from "./kitchen-list-food-model/kitchen-list-food-model.component";
import { OrderDetail, OrderDetailGroupBy } from '../../../../shared/interfaces/order.interface';

@Component({
  selector: 'app-kitchen-food-type',
  standalone: true,
  imports: [KitchenListFoodModelComponent],
  templateUrl: './kitchen-food-type.component.html',
  styleUrl: './kitchen-food-type.component.scss'
})
export class KitchenFoodTypeComponent implements OnInit{
  @Output() refreshToKitchen = new EventEmitter()
  refresh(orderDetailId: string) {
    this.refreshToKitchen.emit();
    const newListOrderDetail = this.orderDetailList.data.filter(f => f.id !== orderDetailId); 
    this.orderDetailListSort = newListOrderDetail.sort((a, b) => b.quantity - a.quantity);
  }
  
  @Input() orderDetailList: OrderDetailGroupBy = {
    name: "",
    data: [],
    quantity: 0
  };
  orderDetailListSort: OrderDetail[] = [];
  ngOnInit(): void {
    this.orderDetailListSort = this.orderDetailList.data.sort((a, b) => b.quantity - a.quantity);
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

}
