import { Component, OnInit } from '@angular/core';
import { KitchenFoodTypeComponent } from "../../components/kitchen-component/kitchen-food-type/kitchen-food-type.component";
import { Router } from '@angular/router';
import { OrderService } from '../../../shared/services/order/order.service';
import { OrderDetail, OrderDetailGroupBy } from '../../../shared/interfaces/order.interface';
import { from, groupBy, mergeMap, of, toArray, zip } from 'rxjs';
import { UserService } from '../../../shared/services/user/user.service';

@Component({
  selector: 'app-kitchen',
  standalone: true,
  imports: [KitchenFoodTypeComponent],
  templateUrl: './kitchen.component.html',
  styleUrl: './kitchen.component.scss'
})
export class KitchenComponent implements OnInit {
  handleRefresh() {
    this.getAllOrderDetailByStatus()
  }

  orderDetailList: OrderDetail[] = [];
  orderDetailListGroupBy: OrderDetailGroupBy[] = [];



  constructor(private router: Router,
    private orderService: OrderService,
    private userService: UserService
  ) { }
  ngOnInit(): void {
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
  }

  getAllOrderDetailByStatus() {
    this.orderService.getAllOrderDetailByStatus().subscribe(
      (res) => {
        const orderDetailList: OrderDetailGroupBy[] = [];
        from(res.data)
          .pipe(
            groupBy(
              orderDetail => orderDetail.product.name_en,
              orderDetail => orderDetail
            ),
            mergeMap(group => zip(of(group.key), group.pipe(toArray())))
          )
          .subscribe(
            (res) => {
              orderDetailList.push({
                name: res[0],
                data: res[1],
                quantity: res[1].reduce((currentQuantity, orderDetail) => currentQuantity + orderDetail.quantity, 0)
              });
            }
          );
        this.orderDetailListGroupBy = orderDetailList.sort((a, b) => b.quantity - a.quantity);


      }, (err) => {
        console.log(err);

      }
    )
  }

}
