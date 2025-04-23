import { Component, DoCheck, Input, OnChanges, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HeaderNavbarCardComponent } from "./header-navbar-card/header-navbar-card.component";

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
  ngOnInit(): void {
    
  }

  role = localStorage.getItem('role');
  hidden = false;
  ngDoCheck(): void {
    if (localStorage.getItem('role')==="STAFF") {
      this.listFuction = this.staffFuction
      this.hidden = true
    }
    if (localStorage.getItem('role') === "KITCHEN") {
      this.listFuction = this.kitchenFuction
      this.hidden = true
    }
    if (localStorage.getItem('role') !== "STAFF" && localStorage.getItem('role') !== "KITCHEN") {
      this.listFuction = this.homeFuction
      this.hidden = false
    }
    const orderDetailString = localStorage.getItem("orderDetail") || "[]";
    this.orderDetail = JSON.parse(orderDetailString);
    let detailNumber = 0
    this.orderDetail.map(f => detailNumber++);
    this.orderDetailNumber = detailNumber;
  }
  listFuction: any = [];
  staffFuction = [
    {
      id: 1,
      name: "Dashboard",
      link: "/staff"
    },
    {
      id: 2,
      name: "Bàn",
      className: "fa-solid fa-utensils",
      link: "/staff/table"
    },
    {
      id: 3,
      name: "Đơn",
      className: "bi bi-card-checklist",
      link: "/staff/order"
    },
    {
      id: 4,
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
