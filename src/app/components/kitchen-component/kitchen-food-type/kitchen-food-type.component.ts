import { Component, EventEmitter, Input, OnInit, Output, output } from '@angular/core';
import { KitchenListFoodModelComponent } from "./kitchen-list-food-model/kitchen-list-food-model.component";
import { OrderDetail, OrderDetailGroupBy } from '../../../../shared/interfaces/order.interface';
import { map } from 'rxjs';

@Component({
  selector: 'app-kitchen-food-type',
  standalone: true,
  imports: [KitchenListFoodModelComponent],
  templateUrl: './kitchen-food-type.component.html',
  styleUrl: './kitchen-food-type.component.scss'
})
export class KitchenFoodTypeComponent implements OnInit{
  @Output() refreshToKitchen = new EventEmitter()
  totalQuantity = 0;
  refresh(orderDetailId: string) {
    this.refreshToKitchen.emit();
    const newListOrderDetail = this.orderDetailList.data.filter(f => f.id !== orderDetailId); 
    this.orderDetailListSort = newListOrderDetail.sort();
  }
  
  @Input() orderDetailList: OrderDetailGroupBy = {
    name: "",
    data: [],
    quantity: 0,
    time: "",
  };
  orderDetailListSort: OrderDetail[] = [];
  ngOnInit(): void {
    this.orderDetailListSort = this.orderDetailList.data.sort();
    if (localStorage.getItem(this.orderDetailList.name)===null) {
      this.orderDetailListSort.map(orderDetail => this.totalQuantity+=orderDetail.quantity);
    } else {
      this.totalQuantity = parseInt(localStorage.getItem(this.orderDetailList.name)||"0");
    }
    console.log(this.totalQuantity);
    
    localStorage.setItem("listOrderDetail", JSON.stringify([]));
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
      localStorage.removeItem(this.orderDetailList.name)
    } else {    
      this.totalQuantity = this.totalQuantity - 1;
      console.log(this.totalQuantity);
      localStorage.setItem(this.orderDetailList.name, JSON.stringify(this.totalQuantity));
    }
  }
}
