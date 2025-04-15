import { Component, OnInit } from '@angular/core';
import { KitchenFoodTypeComponent } from "../../components/kitchen-component/kitchen-food-type/kitchen-food-type.component";
import { Router } from '@angular/router';
import { OrderService } from '../../../shared/services/order/order.service';

@Component({
  selector: 'app-kitchen',
  standalone: true,
  imports: [KitchenFoodTypeComponent],
  templateUrl: './kitchen.component.html',
  styleUrl: './kitchen.component.scss'
})
export class KitchenComponent implements OnInit{

  

  constructor(private router: Router,private orderService: OrderService){}
  ngOnInit(): void {
    if (localStorage.getItem('role') === "STAFF") {
      this.router.navigate(['staff'])
    } else if (localStorage.getItem('role') !== "KITCHEN") {
      this.router.navigate([''])
    }
    this.orderService.getAllOrderDetailByStatus().subscribe(
      (res) => {
        console.log(res.data);
        
      }
    )
  }
  listFood = [
    {
      id: "1",
      name: "food 1",
      quantity: 6,
      table: [
        {
          id: "1",
          name: "VIP1",
          quantity: 3,
          description: ""
        },
        {
          id: "2",
          name: "S2",
          quantity: 2,
          description: "ít ớt"
        },
        {
          id: "3",
          name: "S1",
          quantity: 1,
          description: ""
        }
      ]
    },
    {
      id: "2",
      name: "food 2",
      quantity: 5,
      table: [
        {
          id: "1",
          name: "VIP1",
          quantity: 4,
          description: ""
        },
        {
          id: "2",
          name: "S2",
          quantity: 1,
          description: "ít ớt"
        }
      ]
    }
  ]
}
