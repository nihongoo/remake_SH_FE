import { Component, OnInit } from '@angular/core';
import { BillDetailComponent } from "../../../../components/staff-component/bill-detail/bill-detail.component";
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../../../../../shared/services/service/order.service';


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
  id: any;

  constructor(private route: ActivatedRoute, private orderService: OrderService) {

  }

  ngOnInit(): void {
    if (this.route.snapshot.paramMap.get('id') === null) {
      console.log("no params");
    } else {
      this.id = this.route.snapshot.paramMap.get('id')
      this.orderService.getOderObservable().subscribe(
        (res) => {
          this.listOrder = res.data
          console.log("data:", this.id);
          this.order = this.listOrder.filter((order: any, index: number) => {
            console.log(this.id);

            if (order.id == this.id) {
              return order;
            }
          });
          console.log(this.order);
          
        }
      )


    }

  }


  listOrder: any[] = [];



  order: any;

}
