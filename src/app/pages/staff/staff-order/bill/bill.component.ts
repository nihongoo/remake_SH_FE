import { Component, OnInit } from '@angular/core';
import { BillDetailComponent } from "../../../../components/staff-component/bill-detail/bill-detail.component";
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../../../../../shared/services/order/order.service';
import { Order, OrderDetail } from '../../../../../shared/interfaces/order.interface';
import { Table } from '../../../../../shared/interfaces/table.interface';


@Component({
  selector: 'app-bill',
  standalone: true,
  imports: [BillDetailComponent],
  templateUrl: './bill.component.html',
  styleUrl: './bill.component.scss'
})
export class BillComponent implements OnInit {
  payment = "";
  cash = "cash-h";
  bank = "";
  handleSubmit(orderId: any) {
    console.log("submit", orderId);

  }
  handleClick(payment: string, orderId: any) {
    if (payment === "cash") {
      this.payment = payment;
      this.cash = "cash-h";
      this.bank = "";
    } else {
      this.payment = payment
      this.bank = "bank-h";
      this.cash = "";
    }
    console.log(payment + "and" + orderId);
  }

  constructor(private route: ActivatedRoute, private orderService: OrderService) {

  }

  ngOnInit(): void {
    if (this.route.snapshot.paramMap.get('id') === null) {
      console.log("no params");
    } else {
      const id = this.route.snapshot.paramMap.get('id')
      if (id) {
        this.orderService.getOderByIdObservable(id).subscribe(
          (res) => {
            this.order = res.data
            console.log(this.order);
            
          },
          (err) => {
            console.log(err);
            
          }
        )
      } else {
        console.log("id is null");
        
      }
    }

  }
  
  order: Order = {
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
    paymentMethod: "CASH",
    createAt: new Date,
    paymentedAt: new Date,
    completeAt: new Date,
    status: "CHECKED",
    orderDetails: []
  };

  
  

}
