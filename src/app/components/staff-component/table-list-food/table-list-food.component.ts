import { Component, EventEmitter, Input, Output } from '@angular/core';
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
export class TableListFoodComponent {
  @Input() order: Order = {
    id: "",
    table: {
      id: "",
      name: "",
      category: "NORMAL",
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
    status: "CHECKED",
    orderDetails: []
  };
  @Input() listOrderDetail: OrderDetail[] = []; 
  @Input() name = '';
  @Input() quantity = 0;
  @Input() id = '';
  @Output() resfresh = new EventEmitter<string>();

  constructor(private orderService: OrderService, private router: Router){}
  handleDelete() {
    this.orderService.deleteOrderDetail(this.id).subscribe(
      (res) => {
        const orderBodyData: OrderBodyData = {
          id: this.order.id,
          tableId: this.order.table.id,
          userId: "67ef64b4cb41160882da5002",
          totalPrice: this.order.totalPrice,
          discountPrice: this.order.discountPrice,
          finalPrice: this.order.finalPrice,
          paymentMethod: this.order.paymentMethod,
          createdAt: this.order.createdAt,
          paymentedAt: this.order.paymentedAt,
          completedAt: this.order.completedAt,
          status: this.order.status
        }
        let discount = 0;
        let total = 0;
        this.listOrderDetail.map(item => {
          discount += item.discount!
          total += item.totalPrice
        })
        orderBodyData.discountPrice = discount;
        orderBodyData.totalPrice = total;
        orderBodyData.finalPrice = total - discount;
        this.orderService.updateOrderById(orderBodyData.id, orderBodyData).subscribe(
          (res) => {
            console.log(res);
          }, (err) => {
            console.log(err);

          }
        )

        this.resfresh.emit()
        
        
      }, (err) => {
        console.log(err);
      }
    );
  }

}
