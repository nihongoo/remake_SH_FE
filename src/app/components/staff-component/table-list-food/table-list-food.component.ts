import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { OrderService } from '../../../../shared/services/order/order.service';
import { Order, OrderBodyData, OrderDetail } from '../../../../shared/interfaces/order.interface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-table-list-food',
  standalone: true,
  imports: [MatBadgeModule],
  templateUrl: './table-list-food.component.html',
  styleUrl: './table-list-food.component.scss'
})
export class TableListFoodComponent implements OnInit{
  @Input() order: Order = {
    id: "",
    table: {
      id: "",
      name: "",
      categoryId: "",
      status: "UNSET"
    },
    user: {
      id: "",
      email: "",
      name: "",
      password: "",
      phone: "",
      role: "STAFF"
    },
    totalPrice: 0,
    finalPrice: 0,
    discountPrice: 0,
    paymentMethod: "CASH",
    createdAt: new Date,
    paymentedAt: new Date,
    completedAt: new Date,
    status: "UNCHECKED",
    orderDetails: []
  };
  @Input() listOrderDetail: OrderDetail[] = []; 
  @Input() name = '';
  @Input() quantity = 0;
  @Input() id = '';
  @Output() resfresh = new EventEmitter<string>();
  @Input() filterType = ""

  hidden: boolean = false;

  constructor(private orderService: OrderService, private router: Router){}
  ngOnInit(): void {
    if (this.filterType !== "pending-h" && this.filterType !== "processing-h"){
      this.hidden = true;
    }
  }
  handleDelete() {
    this.orderService.deleteOrderDetail(this.id).subscribe(
      (res) => {
        this.resfresh.emit(this.filterType)
      }, (err) => {
        console.log(err);
      }
    );
  }

}
