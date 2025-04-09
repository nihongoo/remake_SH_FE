import { Component } from '@angular/core';
import { BillDetailComponent } from "../../../../components/staff-component/bill-detail/bill-detail.component";


@Component({
  selector: 'app-bill',
  standalone: true,
  imports: [BillDetailComponent],
  templateUrl: './bill.component.html',
  styleUrl: './bill.component.scss'
})
export class BillComponent {

  

  listOrder: any[] = [
    {
      id: "1",
      user: "User1",
      completeAt: new Date(),
      createAt: new Date(),
      finalPrice: 190000,
      paymentAt: new Date(),
      paymentType: 'CASH',
      table: "VIP1",
      totalPrice: 480000,
      status: 'UNCHECKED',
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

  

  order = {};

}
