import { Component, OnInit } from '@angular/core';
import { StaffOrderCardComponent } from "../../../components/staff-component/staff-order-card/staff-order-card.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-staff-order',
  standalone: true,
  imports: [StaffOrderCardComponent],
  templateUrl: './staff-order.component.html',
  styleUrl: './staff-order.component.scss'
})
export class StaffOrderComponent implements OnInit{
  constructor(private router: Router){}

  ngOnInit(): void {
    if (localStorage.getItem('role') === "KITCHEN") {
      this.router.navigate(['kitchen'])
    } else if (localStorage.getItem('role') !== "STAFF") {
      this.router.navigate([''])
    }
  }
  listOrder = [
    {
      id: 1,
      table: "VIP1",
      total: 100.000
    },
    {
      id: 2,
      table: "S1",
      total: 300.000
    },
    {
      id: 3,
      table: "S2",
      total: 150.000
    },
    {
      id: 4,
      table: "BAR1",
      total: 400.000
    },
    {
      id: 5,
      table: "1",
      total: 50.000
    },
  ]

}
