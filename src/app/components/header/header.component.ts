import { Component, DoCheck, Input, OnChanges, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HeaderNavbarCardComponent } from "./header-navbar-card/header-navbar-card.component";
import { OrderService } from '../../../shared/services/order/order.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterModule,
    HeaderNavbarCardComponent
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements DoCheck, OnInit{
  
  orderDetail: any[] = [];
  orderDetailNumber: number = 0;
  constructor(private orderService: OrderService) { }
  numberOrder: number = 0;
  ngOnInit(): void {  
    if (this.role === "STAFF") {
      this.orderService.getOderObservable().subscribe(
        (res) => {
          res.data.map(order => this.numberOrder += 1);
        }
      )
    }
  }

  role = localStorage.getItem('role');
  hidden = false;
  ngDoCheck(): void {
    const orderDetailString = localStorage.getItem("orderDetail") || "[]";
    this.orderDetail = JSON.parse(orderDetailString);
    let detailNumber = 0
    this.orderDetail.map(f => detailNumber++);
    this.orderDetailNumber = detailNumber;
    if (localStorage.getItem('role')==="STAFF") {
      this.listFuction = this.staffFuction
      this.role = "STAFF"
      this.hidden = false
    }
    if (localStorage.getItem('role') === "KITCHEN") {
      this.role = "KITCHEN"
      this.listFuction = this.kitchenFuction
      this.hidden = true
    }
    if (localStorage.getItem('role') !== "STAFF" && localStorage.getItem('role') !== "KITCHEN") {
      this.role = ""
      this.listFuction = this.homeFuction
      this.hidden = false
    }
  }
  listFuction: any = [];
  staffFuction = [
    {
      id: 1,
      name: "Bàn",
      className: "fa-solid fa-utensils",
      link: "/staff/table"
    },
    {
      id: 2,
      name: "Đơn",
      className: "bi bi-card-checklist",
      link: "/staff/order"
    },
    {
      id: 3,
      name: "Đăng xuất",
      className: "bi bi-person-fill",
    }
  ]

  homeFuction = [
    {
      id: 1,
      name: "Đăng nhập",
      className: "bi bi-person-fill",
      link: "/login"
    }
  ]

  kitchenFuction = [
    {
      id: 1,
      name: "Đăng xuất",
      className: "bi bi-person-fill",
    }
  ]


  isModelOpen = false;
  handleClickNavbar() {
    if (this.isModelOpen === true) {
      this.isModelOpen = false;
    } else {
      this.isModelOpen = true;
      
    }
  }
  languages: string[] = ["EN", "VN"];
  language = this.languages[1];

  onDropdownChange(value: string) {
    this.language = value
  }
  handleCloseModel() {
    this.isModelOpen = false;
  }

}
