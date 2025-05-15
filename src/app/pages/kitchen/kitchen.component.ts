import { Component, OnDestroy, OnInit } from '@angular/core';
import { KitchenFoodTypeComponent } from "../../components/kitchen-component/kitchen-food-type/kitchen-food-type.component";
import { Router } from '@angular/router';
import { OrderService } from '../../../shared/services/order/order.service';
import { OrderDetail, OrderDetailGroupBy } from '../../../shared/interfaces/order.interface';
import { from, groupBy, mergeMap, of, toArray, zip } from 'rxjs';
import { UserService } from '../../../shared/services/user/user.service';
import { WebsocketService } from '../../../shared/services/websocket/websocket.service';

@Component({
  selector: 'app-kitchen',
  standalone: true,
  imports: [KitchenFoodTypeComponent],
  templateUrl: './kitchen.component.html',
  styleUrl: './kitchen.component.scss'
})
export class KitchenComponent implements OnInit,OnDestroy{


  orderDetailListGroupBy: OrderDetailGroupBy[] = [];



  constructor(private router: Router,
    private orderService: OrderService,
    private userService: UserService,
    private webSocketService: WebsocketService
  ) { }
  ngOnInit(): void {
    this.webSocketService.connect("");
    this.userService.getCurrentUser().subscribe(
      (res) => {
        if (res.data.role === "STAFF") {
          this.router.navigate(['/staff'])
        }
      }, (err) => {
        this.router.navigate(['/'])
      }
    )
    this.getAllOrderDetailByStatus();
    this.webSocketService.onMessage().subscribe(message => {
      this.getAllOrderDetailByStatus();
    })
    
  }
  ngOnDestroy(): void {
    this.webSocketService.disconnect();
  }
  
  getAllOrderDetailByStatus() {
    this.orderService.getAllOrderDetailByStatus().subscribe(
      (res) => {
        const orderDetailList: OrderDetailGroupBy[] = [];
        const kitchen = res.data.filter(f => f.destination === "KITCHEN").sort((a,b)=>parseInt(a.id)-parseInt(b.id));
        from(kitchen)
          .pipe(
            groupBy(
              orderDetail => orderDetail.product.name_vn,
              orderDetail => orderDetail
            ),
            mergeMap(group => zip(of(group.key), group.pipe(toArray())))
          )
          .subscribe(
            (res) => {
              orderDetailList.push({
                name: res[0],
                data: res[1],
                time: res[1][0].id,
                quantity: res[1].reduce((currentQuantity, orderDetail) => currentQuantity + orderDetail.quantity, 0)
              });
            }
          );
        this.orderDetailListGroupBy = orderDetailList.sort((a, b) => parseInt(a.time) - parseInt(b.time));

      }
    )
  }
  handleRefresh() {
    this.webSocketService.sendMessage("orderDetail");
    this.getAllOrderDetailByStatus()
  }

}
