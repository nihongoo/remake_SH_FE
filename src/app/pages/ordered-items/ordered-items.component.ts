import { Component, OnInit } from '@angular/core';
import { CardComponent } from "../../components/card/card.component";
import { OrderDetail } from '../../../shared/interfaces/order.interface';
import { OrderService } from '../../../shared/services/order/order.service';
import { TableService } from '../../../shared/services/table/table.service';

@Component({
  selector: 'app-ordered-items',
  standalone: true,
  imports: [CardComponent],
  templateUrl: './ordered-items.component.html',
  styleUrl: './ordered-items.component.scss'
})
export class OrderedItemsComponent implements OnInit{

  orderDetailList: OrderDetail[] = [];
  termOrderDetailList: OrderDetail[] = [];
  total: number = 0;

  constructor(private orderService: OrderService, private tableService: TableService){}

  ngOnInit(): void {
    const listOrderDetailTermString = localStorage.getItem("orderDetail")
    if (listOrderDetailTermString!==null) {
      const listOrderDetailTerm = JSON.parse(listOrderDetailTermString);
      this.termOrderDetailList = listOrderDetailTerm;
      this.termOrderDetailList.map(orderDetail => {
        this.total += orderDetail.totalPrice;
      }) 
    }
    console.log(this.termOrderDetailList);
    


  }

  createOrderDetail() {
    
  }

  getTable() {
    
  }





  handleClick():void {
    
  }
  handleFilterClick(filterType: string) {
    console.log(filterType);
  }
}
