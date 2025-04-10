import { Component, OnInit } from '@angular/core';
import { BillDetailComponent } from "../../../../components/staff-component/bill-detail/bill-detail.component";
import { ActivatedRoute, Router } from '@angular/router';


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

  constructor(private route: ActivatedRoute, private router: Router) {

  }
  
  ngOnInit(): void {
    if (localStorage.getItem('role') === "KITCHEN") {
      this.router.navigate(['kitchen'])
    } else if (localStorage.getItem('role') !== "STAFF") {
      this.router.navigate([''])
    }
    if (this.route.snapshot.paramMap.get('id') === null) {
      console.log("no params");
    } else {
      this.id = this.route.snapshot.paramMap.get('id')

      this.order = this.listOrder.filter((order: any, index: number) => {
        console.log(this.id);

        if (order.id == this.id) {
          return order;
        }
      });
      console.log(this.order[0]);
    }

  }


  listOrder: any[] = [
    {
      id: "1",
      user: "User1",
      completeAt: new Date(),
      createAt: new Date(),
      finalPrice: 462000,
      paymentAt: new Date(),
      paymentType: 'CASH',
      table: "VIP1",
      totalPrice: 660000,
      status: 'UNCHECKED',
      discountPrice: 30,
      orderDetails: [
        {
          id: "1",
          product: "Product 1",
          total: 2,
          discount: 30,
          price: 300000
        },
        {
          id: "2",
          product: "Product 2",
          total: 2,
          discount: 0,
          price: 30000
        },
      ]
    },
    {
      id: "2",
      user: "User2",
      completeAt: new Date(),
      createAt: new Date(),
      finalPrice: 190000,
      paymentAt: new Date(),
      paymentType: 'CASH',
      table: "VIP2",
      totalPrice: 480000,
      status: 'UNCHECKED',
      discountPrice: 30,
      orderDetails: [
        {
          id: "1",
          product: "Product 1",
          total: 2,
          discount: 30,
          price: 300000
        },
        {
          id: "2",
          product: "Product 2",
          total: 2,
          discount: 0,
          price: 30000
        },
      ]
    },
    {
      id: "3",
      user: "User3",
      completeAt: new Date(),
      createAt: new Date(),
      finalPrice: 190000,
      paymentAt: new Date(),
      paymentType: 'CASH',
      table: "VIP3",
      totalPrice: 480000,
      status: 'UNCHECKED',
      discountPrice: 30,
      orderDetails: [
        {
          id: "1",
          product: "Product 1",
          total: 2,
          discount: 30,
          price: 300000
        },
        {
          id: "2",
          product: "Product 2",
          total: 2,
          discount: 0,
          price: 30000
        },
      ]
    },
  ];



  order: any;

}
